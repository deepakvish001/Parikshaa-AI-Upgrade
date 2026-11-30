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

    // Wrong: the total is an int. 3000 scores of 10^6 make 3·10^9, more than 2^31 - 1,
    // so the total wraps around to a negative number and the best player looks like the worst.
    static int totalOf(Player p) {
        int total = 0;
        for (int s : p.scores) total += s;
        return total;
    }

    static int bestPlayer(Player[] players) {
        int best = 0;
        long bestTotal = totalOf(players[0]);
        for (int i = 1; i < players.length; i++) {
            long cur = totalOf(players[i]);
            if (cur * players[best].scores.length > bestTotal * players[i].scores.length) {
                best = i;
                bestTotal = cur;
            }
        }
        return best;
    }

    static long avgHundredths(Player p) {
        long k = p.scores.length;
        return (200L * totalOf(p) + k) / (2 * k);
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
        long c = Math.abs(h % 100);
        System.out.print(players[b].name + " " + (h / 100) + "." + (c < 10 ? "0" : "") + c + "\n");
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
