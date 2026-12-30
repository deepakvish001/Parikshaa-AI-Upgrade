import java.io.*;
import java.util.*;

/** An account that changes its owner, with the server before and after. */
record Move(String key, String from, String to) {}

class Ring {
    /** The hash of the statement: a position from 0 to size - 1. */
    static int spot(String text, int size) {
        long h = 0;
        for (char c : text.toCharArray()) {
            h += c;
            h = h * h * h % size;
        }
        return (int) h;
    }

    private final int size, points;
    private final TreeMap<Integer, TreeSet<String>> stands = new TreeMap<>(); // position -> the servers there
    private final TreeMap<String, String> home = new TreeMap<>(); // account -> owner, in order of the keys

    Ring(int size, int points) {
        this.size = size;
        this.points = points;
    }

    private String owner(String key) {
        Map.Entry<Integer, TreeSet<String>> point = stands.ceilingEntry(spot(key, size));
        return (point != null ? point : stands.firstEntry()).getValue().first();
    }

    /** Give each account to its owner of now, and say which ones changed hands. */
    private List<Move> settle() {
        List<Move> moves = new ArrayList<>();
        for (Map.Entry<String, String> account : home.entrySet()) {
            String from = account.getValue(), to = owner(account.getKey());
            if (to.equals(from)) continue;
            moves.add(new Move(account.getKey(), from, to));
            account.setValue(to);
        }
        return moves;
    }

    List<Move> join(String name) {
        for (int i = 1; i <= points; i++) stands.computeIfAbsent(spot(i + "#" + name, size), p -> new TreeSet<>()).add(name);
        return settle();
    }

    List<Move> leave(String name) {
        for (TreeSet<String> names : stands.values()) names.remove(name);
        stands.values().removeIf(TreeSet::isEmpty);
        return settle();
    }

    String put(String key) {
        return home.computeIfAbsent(key, this::owner);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Ring ring = new Ring(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("put")) {
                out.append(w[1] + " " + ring.put(w[1]) + "\n");
                continue;
            }
            List<Move> moves = w[0].equals("join") ? ring.join(w[1]) : ring.leave(w[1]);
            for (Move m : moves) out.append(m.key() + " " + m.from() + " -> " + m.to() + "\n");
            out.append("moved " + moves.size() + "\n");
        }
        System.out.print(out);
    }
}
