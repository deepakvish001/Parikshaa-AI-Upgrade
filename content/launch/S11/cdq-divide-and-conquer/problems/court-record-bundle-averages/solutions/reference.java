import java.io.*;
import java.util.*;

public class Main {
    static long countBundles(int[] x, int[] y, int K, int P, int Q) {
        int n = x.length;
        int[] a = new int[n + 1], b = new int[n + 1], rk = new int[n + 1];
        for (int i = 0; i < n; i++) {
            a[i + 1] = a[i] + x[i] - P;
            b[i + 1] = b[i] + y[i] - Q;
        }
        int[] vals = b.clone();
        java.util.Arrays.sort(vals);
        int top = 0;
        for (int i = 0; i <= n; i++)
            if (i == 0 || vals[i] != vals[i - 1]) vals[top++] = vals[i];
        for (int i = 0; i <= n; i++) rk[i] = java.util.Arrays.binarySearch(vals, 0, top, b[i]) + 1;
        int m = 2 * (n - K + 1);
        int[] key = new int[m], spot = new int[m], tree = new int[top + 1];
        int[] order = new int[m], merged = new int[m], used = new int[m];
        for (int r = K; r <= n; r++) {
            int at = 2 * (r - K);
            key[at] = 2 * a[r - K];
            spot[at] = rk[r - K];
            key[at + 1] = 2 * a[r] + 1;
            spot[at + 1] = rk[r];
        }
        for (int i = 0; i < m; i++) order[i] = i;
        long total = 0;
        for (int width = 1; width < m; width *= 2) {
            for (int lo = 0; lo + width < m; lo += 2 * width) {
                int mid = lo + width, hi = Math.min(lo + 2 * width, m);
                int i = lo, out = lo, usedCount = 0;
                for (int q = mid; q < hi; q++) {
                    int j = order[q];
                    while (i < mid && key[order[i]] < key[j]) {
                        int t = order[i++];
                        merged[out++] = t;
                        if ((key[t] & 1) != 0) continue;
                        used[usedCount++] = spot[t];
                        for (int k = spot[t]; k <= top; k += k & -k) tree[k]++;
                    }
                    merged[out++] = j;
                    if ((key[j] & 1) == 0) continue;
                    long s = 0;
                    for (int k = spot[j]; k > 0; k &= k - 1) s += tree[k];
                    total += s;  // viz: ask
                }
                for (int c = 0; c < usedCount; c++)
                    for (int k = used[c]; k <= top && tree[k] != 0; k += k & -k) tree[k] = 0;
                while (i < mid) merged[out++] = order[i++];
                System.arraycopy(merged, lo, order, lo, hi - lo);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), P = in.nextInt(), Q = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(countBundles(x, y, K, P, Q));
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
