import java.io.*;
import java.util.*;

public class Main {
    static int[][] tree;

    static int longestFit(int n, int left, int right) {
        int[] nodes = new int[64];
        int count = 0;
        for (int a = left + n, b = right + n; a < b; a >>= 1, b >>= 1) {
            if ((a & 1) == 1) nodes[count++] = a++;
            if ((b & 1) == 1) nodes[count++] = --b;
        }
        int first = n, last = 0;
        for (int t = 0; t < count; t++) {
            int[] node = tree[nodes[t]];
            first = Math.min(first, node[0]);
            last = Math.max(last, node[node.length - 1]);
        }
        int middle = (first + last) / 2, best = 0;
        for (int t = 0; t < count; t++) {
            int[] node = tree[nodes[t]];
            int lo = 0, hi = node.length;
            while (lo < hi) {
                int m = (lo + hi) / 2;
                if (node[m] <= middle) lo = m + 1;
                else hi = m;
            }
            if (lo > 0) best = Math.max(best, node[lo - 1] - first);
            if (lo < node.length) best = Math.max(best, last - node[lo]);
        }
        return best;
    }

    static long cleanPatterns(String s) {
        int n = s.length();
        char[] c = s.toCharArray();
        int[] rk = new int[n], sa = new int[n], fresh = new int[n], lcp = new int[n + 1];
        for (int i = 0; i < n; i++) rk[i] = c[i];
        long base = Math.max(n, 128) + 1;
        long[] key = new long[n];
        for (int k = 1; ; k *= 2) {
            for (int i = 0; i < n; i++) key[i] = (rk[i] * base + (i + k < n ? rk[i + k] + 1 : 0)) * n + i;
            Arrays.sort(key);
            for (int i = 0; i < n; i++) sa[i] = (int) (key[i] % n);
            fresh[sa[0]] = 0;
            for (int i = 1; i < n; i++) fresh[sa[i]] = fresh[sa[i - 1]] + (key[i] / n != key[i - 1] / n ? 1 : 0);
            System.arraycopy(fresh, 0, rk, 0, n);
            if (rk[sa[n - 1]] == n - 1) break;
        }
        for (int i = 0, same = 0; i < n; i++) {
            if (rk[i] == 0) { same = 0; continue; }
            int j = sa[rk[i] - 1];
            while (i + same < n && j + same < n && c[i + same] == c[j + same]) same++;
            lcp[rk[i]] = same;
            if (same > 0) same--;
        }
        tree = new int[2 * n][];
        for (int i = 0; i < n; i++) tree[n + i] = new int[] {sa[i]};
        for (int i = n - 1; i > 0; i--) {
            int[] a = tree[2 * i], b = tree[2 * i + 1], m = new int[a.length + b.length];
            for (int x = 0, y = 0, z = 0; z < m.length; z++) m[z] = y >= b.length || (x < a.length && a[x] < b[y]) ? a[x++] : b[y++];
            tree[i] = m;
        }
        long total = 0;
        int[] depths = new int[n + 1], lefts = new int[n + 1];
        int top = 0;
        for (int i = 1; i <= n; i++) {
            int left = i - 1;
            while (depths[top] > lcp[i]) {
                int depth = depths[top];
                left = lefts[top];
                top--;
                int parent = Math.max(lcp[i], depths[top]);
                int fit = i - left >= 3 ? longestFit(n, left, i) : 0;
                total += Math.max(0, Math.min(depth, fit) - parent);  // viz: range
            }
            if (depths[top] < lcp[i]) {
                top++;
                depths[top] = lcp[i];
                lefts[top] = left;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(cleanPatterns(s));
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
