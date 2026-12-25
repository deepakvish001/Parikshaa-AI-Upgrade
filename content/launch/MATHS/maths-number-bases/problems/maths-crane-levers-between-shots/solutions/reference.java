import java.io.*;
import java.util.*;

public class Main {
    // x lists the shot positions in order. Return the total number of clicks.
    static long totalClicks(int b, long[] x) {
        long[] old = new long[64];
        long total = 0;
        for (long value : x) {
            for (int i = 0; i < 64; i++) {
                long digit = Math.floorMod(value, (long) b);
                value = (value - digit) / (-b);
                total += Math.abs(digit - old[i]);  // viz: lever
                old[i] = digit;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int b = in.nextInt();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(totalClicks(b, x));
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
