import java.io.*;
import java.util.*;

public class Main {
    // got[j] = number of i < j with v[i] < v[j] and p[i] <= p[j]
    static long[] below(int[] v, int[] p) {
        int n = v.length, top = 100001;
        int[] tree = new int[top + 1], order = new int[n], merged = new int[n];
        long[] got = new long[n];
        for (int i = 0; i < n; i++) order[i] = i;
        for (int width = 1; width < n; width *= 2) {
            for (int lo = 0; lo + width < n; lo += 2 * width) {
                int mid = lo + width, hi = Math.min(lo + 2 * width, n);
                int i = lo, out = lo;
                for (int q = mid; q < hi; q++) {
                    int j = order[q];
                    while (i < mid && v[order[i]] < v[j]) {
                        for (int k = p[order[i]]; k <= top; k += k & -k) tree[k]++;
                        merged[out++] = order[i++];
                    }
                    long s = 0;
                    for (int k = p[j]; k > 0; k &= k - 1) s += tree[k];
                    got[j] += s;  // viz: ask
                    merged[out++] = j;
                }
                for (int t = lo; t < i; t++)
                    for (int k = p[order[t]]; k <= top && tree[k] != 0; k += k & -k) tree[k] = 0;
                while (i < mid) merged[out++] = order[i++];
                System.arraycopy(merged, lo, order, lo, hi - lo);
            }
        }
        return got;
    }

    static long countChains(int[] v, int[] p) {
        int n = v.length;
        long[] left = below(v, p);
        int[] fv = new int[n], fp = new int[n];
        for (int i = 0; i < n; i++) {
            fv[i] = 100001 - v[n - 1 - i];
            fp[i] = 100001 - p[n - 1 - i];
        }
        long[] right = below(fv, fp);
        long total = 0;
        for (int j = 0; j < n; j++) total += left[j] * right[n - 1 - j];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(countChains(v, p));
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
