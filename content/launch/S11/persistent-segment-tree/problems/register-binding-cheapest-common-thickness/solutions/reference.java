import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[900005], R = new int[900005], num = new int[900005];
    static long[] total = new long[900005];
    static final int TOP = 1000000;
    static int used = 1;

    static int put(int old, int lo, int hi, int x) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        num[node] = num[old] + 1;
        total[node] = total[old] + x;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (x <= mid) L[node] = put(L[old], lo, mid, x);
            else R[node] = put(R[old], mid + 1, hi, x);
        }
        return node;
    }

    // a[0..n-1] are the pages; question i is l[i], r[i] (from 1), u[i], d[i]. Return {T, cost} for each.
    static long[][] bestThickness(int n, int[] a, int q, int[] l, int[] r, int[] u, int[] d) {
        int[] root = new int[n + 1];
        for (int i = 0; i < n; i++) root[i + 1] = put(root[i], 1, TOP, a[i]);
        long[][] answers = new long[q][];
        for (int i = 0; i < q; i++) {
            int high = root[r[i]], low = root[l[i] - 1];
            long size = r[i] - l[i] + 1, whole = total[high] - total[low];
            long k = (d[i] * size + u[i] + d[i] - 1) / (u[i] + d[i]);  // viz: rank
            long count = 0, add = 0;
            int lo = 1, hi = TOP;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                int here = num[L[high]] - num[L[low]];
                if (k <= here) {
                    high = L[high];
                    low = L[low];
                    hi = mid;
                } else {
                    k -= here;
                    count += here;
                    add += total[L[high]] - total[L[low]];
                    high = R[high];
                    low = R[low];
                    lo = mid + 1;
                }
            }
            long same = num[high] - num[low];
            count += same;
            add += same * lo;
            long cost = u[i] * (lo * count - add) + d[i] * (whole - add - lo * (size - count));
            answers[i] = new long[] {lo, cost};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], l = new int[q], r = new int[q], u = new int[q], d = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            u[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] row : bestThickness(n, a, q, l, r, u, d)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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
