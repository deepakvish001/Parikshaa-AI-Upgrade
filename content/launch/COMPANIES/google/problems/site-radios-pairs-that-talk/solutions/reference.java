import java.io.*;
import java.util.*;

public class Main {
    static void change(int[] tree, int k, int v) {
        for (; k < tree.length; k += k & -k) tree[k] += v;
    }

    static long upto(int[] tree, int k) {
        long s = 0;
        for (; k > 0; k &= k - 1) s += tree[k];
        return s;
    }

    static long countPairs(int n, int d, int[] x, int[] r) {
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long) x[i] * 1000000 + i;
        java.util.Arrays.sort(keys);
        int[] order = new int[n], pos = new int[n], tree = new int[n + 1];
        long[] ends = new long[n];
        int size = 0;
        for (int k = 0; k < n; k++) {
            order[k] = (int) (keys[k] % 1000000);
            pos[k] = x[order[k]];
            if (r[order[k]] >= d) ends[size++] = (long) (pos[k] + r[order[k]]) * 1000000 + k;
        }
        java.util.Arrays.sort(ends, 0, size);
        long total = 0;
        int added = 0, gone = 0;
        for (int j : order) {
            int here = x[j];
            while (added < n && pos[added] <= here - d) {
                if (r[order[added]] >= d) change(tree, added + 1, 1);  // viz: on
                added++;
            }
            while (gone < size && ends[gone] / 1000000 < here) {
                change(tree, (int) (ends[gone] % 1000000) + 1, -1);  // viz: off
                gone++;
            }
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (pos[mid] < here - r[j]) lo = mid + 1;
                else hi = mid;
            }
            if (lo < added) total += upto(tree, added) - upto(tree, lo);  // viz: ask
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] x = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(countPairs(n, d, x, r));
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
