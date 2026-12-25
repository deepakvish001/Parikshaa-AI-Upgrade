import java.io.*;
import java.util.*;

public class Main {
    static long grundyOf(long x) {
        while ((x & 1) == 1) x >>= 1;
        return x >> 1;
    }

    // Return the number of winning first moves.
    static long winningMoves(long[] a) {
        long total = 0;
        for (long x : a) total ^= grundyOf(x);
        long wins = 0;
        for (long x : a) {
            long step = 2 * (grundyOf(x) ^ total) + 1;
            long low = x - x / 2 + 1;
            while (step < low) step *= 2;
            if (step <= x) wins++;  // viz: dimmer
        }
        return wins;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(winningMoves(a));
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
