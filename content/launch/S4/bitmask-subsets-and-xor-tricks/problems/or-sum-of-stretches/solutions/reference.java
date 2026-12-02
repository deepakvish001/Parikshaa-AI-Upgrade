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
        long total = (long) n * (n + 1) / 2;   // the number of stretches
        long ans = 0;
        // Bit b is in the OR of a stretch unless the stretch lies inside a run of boards that all
        // miss bit b. A run of L such boards holds L(L + 1) / 2 stretches. Bits above the largest
        // pattern are 0 everywhere and add nothing.
        for (int b = 0; (mx >> b) > 0; b++) {
            long val = 1L << b;
            long zero = 0;   // stretches with bit b off everywhere
            long run = 0;    // length of the current run of boards without bit b
            for (long x : a) {
                if (((x >> b) & 1) == 1) {
                    zero += run * (run + 1) / 2;
                    run = 0;
                } else {
                    run++;
                }
            }
            zero += run * (run + 1) / 2;   // the run that reaches the last board
            long lit = total - zero;
            long part = lit * val;
            ans += part;   // viz: bit
        }
        System.out.println(ans);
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
