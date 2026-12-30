import java.io.*;
import java.util.*;

class TokenDesk {
    private final Store store;
    private final int size, limit;
    private int given = 0, end = 0; // in hand: the tokens after given, up to end

    TokenDesk(Store store, int size, int limit) {
        this.store = store;
        this.size = size;
        this.limit = limit;
    }

    Integer next() {
        while (given == end) {
            int old = store.read();
            if (old == limit) return null;
            int next = Math.min(old + size, limit);
            if (store.swap(old, next)) {
                given = old;
                end = next;
            }
        }
        return ++given;
    }
}

// ---- The program around your class. ----
class PowerCut extends Error {}

class Store {
    private final int limit;
    private int calls;
    private String cut;
    private Deque<Integer> races;
    int number = 0;

    Store(int limit) {
        this.limit = limit;
        plan("take", List.of());
    }

    /** What will happen in the next call of a desk. */
    void plan(String kind, List<String> more) {
        calls = 0;
        cut = kind.equals("cut") ? more.get(0) : "";
        races = new ArrayDeque<>();
        if (kind.equals("race")) for (String m : more) races.add(Integer.parseInt(m));
    }

    private void count() {
        if (++calls > 50) Main.stop("stopped: too many calls to the store");
    }

    int read() {
        count();
        return number;
    }

    boolean swap(int old, int next) {
        count();
        if (!races.isEmpty()) number = Math.min(limit, number + races.poll());
        if (cut.equals("before")) throw new PowerCut();
        if (number != old) return false;
        number = next;
        if (cut.equals("after")) throw new PowerCut();
        return true;
    }
}

public class Main {
    private static final StringBuilder out = new StringBuilder();

    static void stop(String last) {
        System.out.println(out + last);
        System.exit(0);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int size = Integer.parseInt(s[0]), limit = Integer.parseInt(s[1]);
        Store store = new Store(limit);
        Map<String, TokenDesk> desks = new HashMap<>();
        for (int i = 1; i < q; i++) {
            List<String> w = List.of(in.readLine().split(" "));
            String kind = w.get(0), name = w.get(1);
            if (kind.equals("crash")) {
                desks.remove(name);
                continue;
            }
            TokenDesk desk = desks.computeIfAbsent(name, n -> new TokenDesk(store, size, limit));
            store.plan(kind, w.subList(2, w.size()));
            try {
                Integer token = desk.next();
                out.append(name).append(token == null ? " none" : " " + token).append('\n');
            } catch (PowerCut e) {
                desks.remove(name);
                out.append(name).append(" down\n");
            }
        }
        stop("saved " + store.number);
    }
}
