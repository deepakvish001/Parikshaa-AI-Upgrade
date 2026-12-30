import java.io.*;
import java.util.*;

class Limit {
    private record Counts(int number, int prev, int cur) {}

    private final int limit, window;
    private final Map<String, Counts> counts = new HashMap<>();

    Limit(int limit, int window) {
        this.limit = limit;
        this.window = window;
    }

    /** The window's number and the 2 counts of the shop, as they are at `now`. */
    private Counts look(String shop, int now) {
        int number = now / window;
        Counts seen = counts.get(shop);
        if (seen == null || number > seen.number() + 1) return new Counts(number, 0, 0);
        return number == seen.number() ? seen : new Counts(number, seen.cur(), 0);
    }

    int left(String shop, int now) {
        Counts c = look(shop, now);
        int weight = window - now % window;
        int room = (limit - c.cur()) * window - c.prev() * weight;
        return Math.max(0, room) / window;
    }

    boolean ask(String shop, int now) {
        if (left(shop, now) == 0) return false;
        Counts c = look(shop, now);
        counts.put(shop, new Counts(c.number(), c.prev(), c.cur() + 1));
        return true;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Limit limit = new Limit(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            String says = w[0].equals("left") ? "left " + limit.left(w[2], now) : limit.ask(w[2], now) ? "served" : "refused";
            out.append(w[2]).append(" ").append(says).append("\n");
        }
        System.out.print(out);
    }
}
