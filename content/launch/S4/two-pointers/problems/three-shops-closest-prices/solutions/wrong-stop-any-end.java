import java.io.*;
import java.util.*;

public class Main {
    // Bug: stops as soon as ANY shop is at its last price. But that shop may not hold the smallest
    // price; the pointer to move is elsewhere, and the best triple can still be ahead.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), p = in.nextInt();
        long[] a = new long[n], b = new long[m], c = new long[p];
        for (int x = 0; x < n; x++) a[x] = in.nextLong();
        for (int x = 0; x < m; x++) b[x] = in.nextLong();
        for (int x = 0; x < p; x++) c[x] = in.nextLong();
        int i = 0, j = 0, k = 0;
        long best = -1, pa = 0, pb = 0, pc = 0;
        while (true) {
            long lo = Math.min(a[i], Math.min(b[j], c[k]));
            long hi = Math.max(a[i], Math.max(b[j], c[k]));
            if (best < 0 || hi - lo < best) {
                best = hi - lo;
                pa = a[i]; pb = b[j]; pc = c[k];
            }
            if (i == n - 1 || j == m - 1 || k == p - 1) break;
            if (a[i] == lo) i++;
            else if (b[j] == lo) j++;
            else k++;
        }
        System.out.print(best + "\n" + pa + " " + pb + " " + pc + "\n");
    }
}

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
