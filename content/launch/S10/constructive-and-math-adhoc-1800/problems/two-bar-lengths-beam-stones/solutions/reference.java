import java.io.*;
import java.util.*;

public class Main {
    // a[i] is +w or -w. Return the largest sum that the moves can reach.
    static long bestReading(int n, int k, int m, long[] a) {
        int g = k, h = m;
        while (h != 0) {
            int t = g % h;
            g = h;
            h = t;
        }
        long total = 0, keep = 0, turn = 0;
        for (int r = 0; r < g; r++) {
            int negatives = 0;
            long small = Math.abs(a[r]);
            for (int i = r; i < n; i += g) {
                total += Math.abs(a[i]);
                small = Math.min(small, Math.abs(a[i]));
                if (a[i] < 0) negatives++;
            }
            if (negatives % 2 == 1) keep += 2 * small;  // viz: cls
            else turn += 2 * small;  // viz: even
        }
        return total - Math.min(keep, turn);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(bestReading(n, k, m, a));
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
