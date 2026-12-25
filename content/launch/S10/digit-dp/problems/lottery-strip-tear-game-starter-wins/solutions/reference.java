import java.io.*;
import java.util.*;

public class Main {
    static final int SIDE = 161, MID = 80;

    static void add(long[] after, int v, int h, long ways) {
        after[(v + MID) * SIDE + h + MID] += ways;
    }

    static long upto(long n) {
        if (n <= 0) return 0;
        long[] loose = new long[SIDE * SIDE];
        int value = 0, held = 0;
        String text = Long.toString(n);
        for (int i = 0; i < text.length(); i++) {
            int b = text.charAt(i) - '0';
            long[] after = new long[SIDE * SIDE];
            for (int s = 0; s < SIDE * SIDE; s++) {
                if (loose[s] == 0) continue;
                int v = s / SIDE - MID, h = s % SIDE - MID;
                for (int d = 0; d < 10; d++) add(after, d - Math.min(v, h), v - d, loose[s]);
            }
            if (i == 0) {
                for (int d = 1; d < b; d++) add(after, d, -d, 1);
                value = b;
                held = -b;
            } else {
                for (int d = 1; d < 10; d++) add(after, d, -d, 1);
                for (int d = 0; d < b; d++) add(after, d - Math.min(value, held), value - d, 1);
                int next = b - Math.min(value, held);
                held = value - b;
                value = next;
            }
            loose = after;  // viz: digit
        }
        long wins = value > 0 ? 1 : 0;
        for (int s = 0; s < SIDE * SIDE; s++)
            if (s / SIDE - MID > 0) wins += loose[s];
        return wins;
    }
    // Count tickets l..r on which the first player finishes ahead.
    static long countStarterWins(long l, long r) {
        return upto(r) - upto(l - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long l = in.nextLong();
        long r = in.nextLong();
        System.out.println(countStarterWins(l, r));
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
