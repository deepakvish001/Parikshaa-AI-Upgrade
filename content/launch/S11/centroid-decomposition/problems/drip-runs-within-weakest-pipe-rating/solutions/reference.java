import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, up, pe, part, size;
    static boolean[] gone;
    static int total;

    static void graph(int n, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        up = new int[n + 1];
        pe = new int[n + 1];
        part = new int[n + 1];
        size = new int[n + 1];
        gone = new boolean[n + 1];
        for (int e = 0; e < n - 1; e++) {
            to[2 * e] = v[e];
            nxt[2 * e] = head[u[e]];
            head[u[e]] = 2 * e;
            to[2 * e + 1] = u[e];
            nxt[2 * e + 1] = head[v[e]];
            head[v[e]] = 2 * e + 1;
        }
    }

    static void walk(int root, int parent) {
        up[root] = parent;
        part[0] = root;
        total = 1;
        for (int i = 0; i < total; i++) {
            int x = part[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = k >> 1;
                    part[total++] = y;
                }
            }
        }
    }

    static int centreOf(int start) {
        walk(start, 0);
        for (int i = 0; i < total; i++) size[part[i]] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * size[x] >= total) return x;
            size[up[x]] += size[x];
        }
        return start;
    }
    static long safePairs(long[] arms, int m) {
        Arrays.sort(arms, 0, m);
        int[] keys = new int[m];
        for (int i = 0; i < m; i++) keys[i] = (int) (arms[i] & ((1 << 30) - 1));
        Arrays.sort(keys);
        int[] tree = new int[m + 1];
        long found = 0;
        for (int j = m - 1; j >= 0; j--) {
            int low = (int) (arms[j] >> 30), sum = (int) (arms[j] & ((1 << 30) - 1));
            int lo = 0, hi = m;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (keys[mid] <= low - sum) lo = mid + 1;
                else hi = mid;
            }
            for (int i = lo; i > 0; i -= i & -i) found += tree[i];
            for (int i = Arrays.binarySearch(keys, sum) + 1; i <= m; i += i & -i) tree[i]++;
        }
        return found;
    }

    static long countRuns(int n, int[] u, int[] v, int[] f, int[] r) {
        graph(n, u, v);
        long ans = 0;
        int[] sum = new int[n + 1], low = new int[n + 1], todo = new int[n + 1];
        int left = 0;
        todo[left++] = 1;
        long[] arms = new long[n + 1], own = new long[n + 1];
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            sum[c] = 0;
            low[c] = 1 << 30;
            int all = 0;
            arms[all++] = (long) (1 << 30) << 30;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, c);
                int mine = 0;
                for (int j = 0; j < total; j++) {
                    int x = part[j];
                    sum[x] = sum[up[x]] + f[pe[x]];
                    low[x] = Math.min(low[up[x]], r[pe[x]]);
                    if (sum[x] <= low[x]) own[mine++] = ((long) low[x] << 30) | sum[x];
                }
                for (int j = 0; j < mine; j++) arms[all++] = own[j];
                ans -= safePairs(own, mine);
                todo[left++] = b;
            }
            ans += safePairs(arms, all);  // viz: centre
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], f = new int[n - 1], r = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            f[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(countRuns(n, u, v, f, r));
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
