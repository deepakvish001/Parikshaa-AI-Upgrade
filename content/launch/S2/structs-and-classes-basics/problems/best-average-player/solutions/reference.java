import java.io.*;
import java.util.*;

public class Main {
    static class Player {
        String name;
        int[] scores;

        Player(String name, int[] scores) {
            this.name = name;
            this.scores = scores;
        }
    }

    // The sum of one player's scores. It can reach 10^11, so it is long.
    static long totalOf(Player p) {
        long total = 0;
        for (int s : p.scores) total += s;
        return total;
    }

    // Compare averages exactly: cur / k > bestTotal / bk  is the same as  cur * bk > bestTotal * k.
    // Strict > keeps the first player on a tie.
    static int bestPlayer(Player[] players) {
        int best = 0;
        long bestTotal = totalOf(players[0]);
        for (int i = 1; i < players.length; i++) {
            long cur = totalOf(players[i]);
            long k = players[i].scores.length;
            long bk = players[best].scores.length;
            if (cur * bk > bestTotal * k) {  // viz: check
                best = i;  // viz: move
                bestTotal = cur;
            }
        }
        return best;
    }

    // The average times 100, rounded half up: (200 * total + k) / (2 * k), all in integers.
    static long avgHundredths(Player p) {
        long k = p.scores.length;
        return (200 * totalOf(p) + k) / (2 * k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Player[] players = new Player[n];
        for (int i = 0; i < n; i++) {
            String name = in.next();
            int k = in.nextInt();
            int[] scores = new int[k];
            for (int j = 0; j < k; j++) scores[j] = in.nextInt();
            players[i] = new Player(name, scores);
        }
        int b = bestPlayer(players);
        long h = avgHundredths(players[b]);
        String cents = (h % 100 < 10 ? "0" : "") + (h % 100);
        StringBuilder out = new StringBuilder();
        out.append(players[b].name).append(' ').append(h / 100).append('.').append(cents).append('\n');  // viz: print
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
