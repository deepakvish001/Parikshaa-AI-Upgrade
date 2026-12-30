import java.io.*;
import java.util.*;

class Retrier {
    private record Card(int ready, int number, String name) {}

    private final int first, cap, tries;
    private final PriorityQueue<Card> waiting =
        new PriorityQueue<>(Comparator.comparingInt(Card::ready).thenComparingInt(Card::number));
    private int number = 0;
    private final Map<String, Integer> failed = new HashMap<>();
    private final List<String> dead = new ArrayList<>();

    Retrier(int first, int cap, int tries) {
        this.first = first;
        this.cap = cap;
        this.tries = tries;
    }

    private void join(String name, int ready) {
        waiting.add(new Card(ready, ++number, name));
    }

    void add(int now, String name) {
        failed.put(name, 0);
        join(name, now);
    }

    String take(int now) {
        if (waiting.isEmpty() || waiting.peek().ready() > now) return null;
        return waiting.poll().name();
    }

    void result(int now, String name, String what) {
        if (what.equals("ok")) {
            failed.remove(name);
            return;
        }
        int k = failed.merge(name, 1, Integer::sum);
        if (what.equals("wrong") || k == tries) dead.add(name);
        else join(name, now + (int) Math.min(cap, (long) first << (k - 1)));
    }

    List<String> parked() {
        return new ArrayList<>(dead);
    }

    void again(int now) {
        for (String name : dead) add(now, name);
        dead.clear();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Retrier retrier = new Retrier(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        Deque<String> taken = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "add" -> retrier.add(now, w[2]);
                case "take" -> {
                    String name = retrier.take(now);
                    if (name != null) taken.add(name);
                    out.append("try ").append(name == null ? "-" : name).append("\n");
                }
                case "parked" -> {
                    List<String> names = retrier.parked();
                    out.append("parked ").append(names.isEmpty() ? "-" : String.join(" ", names)).append("\n");
                }
                case "again" -> retrier.again(now);
                default -> {
                    if (!taken.isEmpty()) retrier.result(now, taken.poll(), w[0]);
                }
            }
        }
        System.out.print(out);
    }
}
