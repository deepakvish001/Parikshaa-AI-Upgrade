import java.io.*;
import java.util.*;

public class Main {
    static int[] dsu, headOf, tailOf, nxtOf, afterW;
    static int[][] table, tree;
    static int levels, base;

    static int root(int t) {
        while (dsu[t] != t) t = dsu[t] = dsu[dsu[t]];
        return t;
    }

    static void join(int p, int r, int weight) {
        afterW[tailOf[p]] = weight;
        nxtOf[tailOf[p]] = headOf[r];
        tailOf[p] = tailOf[r];
        dsu[r] = p;
    }

    static int[] block(int p, int s) {
        int left = p, right = p;
        for (int k = levels - 1; k >= 0; k--) {
            int size = 1 << k;
            if (left >= size && table[k][left - size] <= s) left -= size;
            if (right < table[k].length && table[k][right] <= s) right += size;
        }
        return new int[] {left, right};
    }

    static boolean hit(int k, int l2, int r2) {
        int lo = 0, hi = tree[k].length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (tree[k][mid] < l2) lo = mid + 1;
            else hi = mid;
        }
        return lo < tree[k].length && tree[k][lo] <= r2;
    }

    static boolean possible(int pa, int pb, int s) {
        int[] one = block(pa, s);
        if (one[0] <= pb && pb <= one[1]) return true;
        int[] two = block(pb, s);
        for (int lo = one[0] + base, hi = one[1] + base + 1; lo < hi; lo >>= 1, hi >>= 1) {
            if ((lo & 1) == 1) {
                if (hit(lo, two[0], two[1])) return true;
                lo++;
            }
            if ((hi & 1) == 1) {
                if (hit(--hi, two[0], two[1])) return true;
            }
        }
        return false;
    }

    // Return the smallest engine strength of every trip, -1 when impossible.
    static int[] winchStrength(int n, int m, int q, int[] u, int[] v, int[] w, int[] a, int[] b) {
        dsu = new int[n + 1];
        headOf = new int[n + 1];
        tailOf = new int[n + 1];
        nxtOf = new int[n + 1];
        afterW = new int[n + 1];
        for (int t = 0; t <= n; t++) {
            dsu[t] = headOf[t] = tailOf[t] = t;
            afterW[t] = 2000000000;
        }
        long[] roads = new long[m];
        for (int i = 0; i < m; i++) roads[i] = (long) w[i] * 100000 + i;
        Arrays.sort(roads);
        for (long key : roads) {
            int i = (int) (key % 100000);
            int p = root(u[i]), r = root(v[i]);
            if (p != r) join(p, r, w[i]);
        }
        int first = root(1);
        for (int t = 1; t <= n; t++)
            if (root(t) == t && t != first) join(first, t, 2000000000);
        int[] pos = new int[n + 1], order = new int[n];
        int count = 0;
        for (int t = headOf[first]; t != 0; t = nxtOf[t]) {
            pos[t] = count;
            order[count++] = t;
        }
        table = new int[16][];
        table[0] = new int[n - 1];
        for (int i = 0; i + 1 < n; i++) table[0][i] = afterW[order[i]];
        levels = 1;
        for (int step = 1; 2 * step <= n - 1; step *= 2) {
            int[] row = table[levels - 1];
            int[] up = new int[row.length - step];
            for (int i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + step]);
            table[levels++] = up;
        }
        base = 1;
        while (base < n) base *= 2;
        int[] size = new int[2 * base];
        for (int i = 0; i < m; i++) {
            size[base + pos[u[i]]]++;
            size[base + pos[v[i]]]++;
        }
        for (int k = base - 1; k > 0; k--) size[k] = size[2 * k] + size[2 * k + 1];
        tree = new int[2 * base][];
        for (int k = 1; k < 2 * base; k++) tree[k] = new int[size[k]];
        int[] used = new int[2 * base];
        for (int i = 0; i < m; i++) {
            int x = base + pos[u[i]], y = base + pos[v[i]];
            tree[x][used[x]++] = pos[v[i]];
            tree[y][used[y]++] = pos[u[i]];
        }
        for (int k = 2 * base - 1; k > 0; k--) {
            if (k < base) {
                System.arraycopy(tree[2 * k], 0, tree[k], 0, size[2 * k]);
                System.arraycopy(tree[2 * k + 1], 0, tree[k], size[2 * k], size[2 * k + 1]);
            }
            Arrays.sort(tree[k]);
        }
        int[] out = new int[q];
        for (int j = 0; j < q; j++) {
            int pa = pos[a[j]], pb = pos[b[j]], answer = -1;
            if (possible(pa, pb, 0))
                answer = 0;
            else if (m > 0 && possible(pa, pb, (int) (roads[m - 1] / 100000))) {
                int lo = 0, hi = m - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (possible(pa, pb, (int) (roads[mid] / 100000))) hi = mid;
                    else lo = mid + 1;
                }
                answer = (int) (roads[lo] / 100000);
            }
            out[j] = answer;  // viz: trip
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m], a = new int[q], b = new int[q];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        for (int j = 0; j < q; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int t : winchStrength(n, m, q, u, v, w, a, b)) sb.append(t).append('\n');
        System.out.print(sb);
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
