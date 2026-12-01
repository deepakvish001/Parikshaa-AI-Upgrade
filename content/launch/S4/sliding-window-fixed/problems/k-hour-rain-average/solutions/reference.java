import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long t = in.nextLong();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        // Average >= t is the same as total >= t * k, with no division. Up to 2 * 10^14, so long.
        long need = t * k;
        long total = 0;
        for (int i = 0; i < k; i++) total += r[i];  // the first window, hours 1..k (0-based 0..k-1)
        int heavy = (total >= need) ? 1 : 0;  // viz: first
        // Slide: reading i comes in, reading i - k leaves (0-based). The last window ends at i = n - 1.
        for (int i = k; i < n; i++) {
            total += r[i] - r[i - k];  // viz: slide
            if (total >= need) {
                heavy++;  // viz: heavy
            }
        }
        System.out.println(heavy);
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
