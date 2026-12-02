import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long mx = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            mx = Math.max(mx, a[i]);
        }
        long total = 0;
        // Bit b adds val = 2^b for every pair with 1 value that has the bit and 1 that does not:
        // ones * zeros such pairs. Bits above the largest value are 0 everywhere and add nothing.
        for (int b = 0; (mx >> b) > 0; b++) {
            long val = 1L << b;
            long ones = 0;
            for (long x : a) ones += (x >> b) & 1;
            long zeros = n - ones;
            long part = ones * zeros * val;
            total += part;   // viz: bit
        }
        System.out.println(total);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
