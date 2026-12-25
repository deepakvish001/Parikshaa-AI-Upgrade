import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[2500005], R = new int[2500005];
    static long[] total = new long[2500005];
    static int used = 1;

    static int make(int l, int r) {
        L[used] = l;
        R[used] = r;
        total[used] = total[l] + total[r];
        return used++;
    }

    static int leaf(long w) {
        total[used] = w;
        return used++;
    }

    static int build(int[] a, int lo, int hi) {
        if (lo == hi) return leaf(a[lo - 1]);
        int mid = (lo + hi) / 2;
        int l = build(a, lo, mid);
        int r = build(a, mid + 1, hi);
        return make(l, r);
    }

    static int put(int old, int lo, int hi, int pos, int w) {
        if (lo == hi) return leaf(w);
        int mid = (lo + hi) / 2;
        if (pos <= mid) return make(put(L[old], lo, mid, pos, w), R[old]);
        return make(L[old], put(R[old], mid + 1, hi, pos, w));
    }

    static int paste(int base, int source, int lo, int hi, int first, int last) {
        if (last < lo || hi < first) return base;
        if (first <= lo && hi <= last) return source;
        int mid = (lo + hi) / 2;
        int l = paste(L[base], L[source], lo, mid, first, last);
        int r = paste(R[base], R[source], mid + 1, hi, first, last);
        return make(l, r);
    }

    static long readSum(int node, int lo, int hi, int first, int last) {
        if (last < lo || hi < first) return 0;
        if (first <= lo && hi <= last) return total[node];
        int mid = (lo + hi) / 2;
        return readSum(L[node], lo, mid, first, last) + readSum(R[node], mid + 1, hi, first, last);
    }

    // a[0..n-1] is edition 0. Order i is t[i], v[i], x[i], y[i], z[i]. Return the totals of kind 3.
    static List<Long> ledgerSums(int n, int[] a, int q, int[] t, int[] v, int[] x, int[] y, int[] z) {
        int[] root = new int[q + 1];
        root[0] = build(a, 1, n);
        int editions = 1;
        List<Long> answers = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int base = root[v[i]];
            if (t[i] == 1) {
                root[editions++] = put(base, 1, n, x[i], y[i]);
            } else if (t[i] == 2) {
                root[editions++] = paste(base, root[x[i]], 1, n, y[i], z[i]);
            } else {
                answers.add(readSum(base, 1, n, x[i], y[i]));  // viz: report
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], t = new int[q], v = new int[q], x = new int[q], y = new int[q], z = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            v[i] = in.nextInt();
            x[i] = in.nextInt();
            y[i] = in.nextInt();
            if (t[i] == 2) z[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long s : ledgerSums(n, a, q, t, v, x, y, z)) out.append(s).append('\n');
        System.out.print(out);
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
