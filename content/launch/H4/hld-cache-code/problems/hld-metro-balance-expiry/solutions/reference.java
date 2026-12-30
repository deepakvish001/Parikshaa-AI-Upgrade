import java.io.*;
import java.util.*;

class BalanceCache {
    /** Given: the card's own delay, from 0 to spread, always the same. */
    static int jitter(String card, int spread) {
        int sum = 0;
        for (int i = 0; i < card.length(); i++) sum += (i + 1) * card.charAt(i);
        return sum % (spread + 1);
    }

    private record Kept(int balance, int end) {}

    private record End(int second, String card) {}

    private final int life, spread;
    private final Map<String, Kept> kept = new HashMap<>();
    private final PriorityQueue<End> ends = new PriorityQueue<>(Comparator.comparingInt(End::second).thenComparing(End::card));

    BalanceCache(int life, int spread) {
        this.life = life;
        this.spread = spread;
    }

    void put(int now, String card, int balance) {
        int end = now + life + jitter(card, spread);
        kept.put(card, new Kept(balance, end));
        ends.add(new End(end, card));
    }

    Integer get(int now, String card) {
        Kept own = kept.get(card);
        return own != null && now < own.end() ? own.balance() : null;
    }

    List<String> sweep(int now) {
        List<String> dead = new ArrayList<>();
        while (!ends.isEmpty() && ends.peek().second() <= now) {
            End end = ends.poll();
            Kept own = kept.get(end.card());
            if (own == null || own.end() != end.second()) continue; // a newer put moved the end
            kept.remove(end.card());
            dead.add(end.card());
        }
        return dead;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        BalanceCache cache = new BalanceCache(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("put")) {
                cache.put(now, w[2], Integer.parseInt(w[3]));
            } else if (w[0].equals("get")) {
                Integer balance = cache.get(now, w[2]);
                out.append(w[2]).append(' ').append(balance == null ? "miss" : balance.toString()).append('\n');
            } else {
                List<String> dead = cache.sweep(now);
                out.append("swept ").append(dead.isEmpty() ? "nothing" : String.join(" ", dead)).append('\n');
            }
        }
        System.out.print(out);
    }
}
