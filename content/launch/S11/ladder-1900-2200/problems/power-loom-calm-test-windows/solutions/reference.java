import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, first, last;
    static long[] tree;

    static int root(int i) {
        while (parent[i] != i) {
            parent[i] = parent[parent[i]];
            i = parent[i];
        }
        return i;
    }

    static void add(int i, long delta) {
        for (; i < tree.length; i += i & -i) tree[i] += delta;
    }

    static long upto(int i) {
        long s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static long windows(long m) {
        return m * (m + 1) / 2;
    }

    // v[1..n] are the vibrations, queries holds {l, r, x}. Return one answer a query.
    static long[] calmWindows(int n, int[] v, int[][] queries) {
        int q = queries.length;
        parent = new int[n + 1];
        first = new int[n + 1];
        last = new int[n + 1];
        tree = new long[n + 1];
        boolean[] calm = new boolean[n + 2];
        long[] order = new long[n];
        long[] by = new long[q];
        for (int i = 1; i <= n; i++) {
            parent[i] = i;
            order[i - 1] = v[i] * 1000000L + i;
        }
        for (int k = 0; k < q; k++) by[k] = queries[k][2] * 1000000L + k;
        Arrays.sort(order);
        Arrays.sort(by);
        long[] answer = new long[q];
        int done = 0;
        for (long key : by) {
            int k = (int) (key % 1000000);
            int l = queries[k][0], r = queries[k][1], x = queries[k][2];
            while (done < n && order[done] / 1000000 <= x) {
                int i = (int) (order[done++] % 1000000);
                calm[i] = true;
                int lo = i, hi = i;
                for (int j = i - 1; j <= i + 1; j += 2) {
                    if (!calm[j]) continue;
                    int t = root(j);
                    add(first[t], -windows(last[t] - first[t] + 1));
                    parent[t] = i;
                    lo = Math.min(lo, first[t]);
                    hi = Math.max(hi, last[t]);
                }
                first[i] = lo;
                last[i] = hi;
                add(lo, windows(hi - lo + 1));  // viz: join
            }
            long total = 0;
            int left = l, right = r;
            if (calm[l]) {
                int end = Math.min(last[root(l)], r);
                total += windows(end - l + 1);
                left = end + 1;
            }
            if (left <= r && calm[r]) {
                int start = first[root(r)];
                total += windows(r - start + 1);
                right = start - 1;
            }
            if (left <= right) total += upto(right) - upto(left - 1);
            answer[k] = total;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] v = new int[n + 1];
        for (int i = 1; i <= n; i++) v[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] a : queries) for (int j = 0; j < 3; j++) a[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long a : calmWindows(n, v, queries)) out.append(a).append('\n');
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
