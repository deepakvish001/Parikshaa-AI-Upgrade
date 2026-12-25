import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    static long pairsOf(long k) {
        return k * (k - 1) / 2;
    }

    // Return {p, q}: the probability that a random pair can start a game.
    static long[] playChance(String bat, String ball) {
        long noBat = 0, noBall = 0, neither = 0;
        for (int i = 0; i < bat.length(); i++) {
            boolean a = bat.charAt(i) == '0';
            boolean b = ball.charAt(i) == '0';
            if (a) noBat++;
            if (b) noBall++;
            if (a && b) neither++;  // viz: student
        }
        long total = pairsOf(bat.length());
        long good = total - pairsOf(noBat) - pairsOf(noBall) + pairsOf(neither);
        long g = gcdOf(good, total);
        return new long[] {good / g, total / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String bat = in.next();
        String ball = in.next();
        long[] answer = playChance(bat, ball);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
