import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), p = in.nextInt();
        long[] a = new long[n], b = new long[m], c = new long[p];
        for (int x = 0; x < n; x++) a[x] = in.nextLong();
        for (int x = 0; x < m; x++) b[x] = in.nextLong();
        for (int x = 0; x < p; x++) c[x] = in.nextLong();
        int i = 0, j = 0, k = 0;
        long best = -1;   // the smallest gap seen so far; -1 means none yet
        long pa = 0, pb = 0, pc = 0;
        while (true) {
            long lo = Math.min(a[i], Math.min(b[j], c[k]));
            long hi = Math.max(a[i], Math.max(b[j], c[k]));
            long gap = hi - lo;   // viz: look
            // strictly smaller only: the first triple with the best gap is also the cheapest one
            if (best < 0 || gap < best) {
                best = gap;
                pa = a[i]; pb = b[j]; pc = c[k];   // viz: better
            }
            // move the pointer at the smallest price; stop when that shop has no next price
            if (a[i] == lo) {
                if (++i == n) break;
            } else if (b[j] == lo) {
                if (++j == m) break;
            } else {
                if (++k == p) break;
            }
        }
        System.out.print(best + "\n" + pa + " " + pb + " " + pc + "\n");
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
