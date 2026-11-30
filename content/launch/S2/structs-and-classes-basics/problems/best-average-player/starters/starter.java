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

    // Return the sum of p.scores.
    static long totalOf(Player p) {
        // TODO: your code here
        return 0;
    }

    // Return the index of the player with the best average.
    // Two averages that are equal as fractions are a tie: return the first such player.
    static int bestPlayer(Player[] players) {
        // TODO: your code here
        return 0;
    }

    // Return the average of p.scores times 100, rounded half up to a whole number.
    // Example: scores 1 0 0 0 0 0 0 0 have average 0.125, so return 13.
    static long avgHundredths(Player p) {
        // TODO: your code here
        return 0;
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
        out.append(players[b].name).append(' ').append(h / 100).append('.').append(cents).append('\n');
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
