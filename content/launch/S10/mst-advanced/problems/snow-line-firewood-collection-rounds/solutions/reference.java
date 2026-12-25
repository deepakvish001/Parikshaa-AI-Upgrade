import java.io.*;
import java.util.*;

public class Main {
    static int[] dsu, headOf, tailOf, nxtOf, afterW;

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

    // a, u, v, w, type, x, y start at index 0; villages are 1..n.
    // Return the answers of the type 2 events in order.
    static List<Long> collectWood(int n, int m, int q, int[] a, int[] u, int[] v, int[] w, int[] type, int[] x, int[] y) {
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
        int size = 0;
        for (int t = headOf[first]; t != 0; t = nxtOf[t]) {
            pos[t] = size;
            order[size++] = t;
        }
        int[][] table = new int[16][];
        table[0] = new int[n - 1];
        for (int i = 0; i + 1 < n; i++) table[0][i] = afterW[order[i]];
        int levels = 1;
        for (int step = 1; 2 * step <= n - 1; step *= 2) {
            int[] row = table[levels - 1];
            int[] up = new int[row.length - step];
            for (int i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + step]);
            table[levels++] = up;
        }
        long[] stock = new long[n];
        TreeSet<Integer> full = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            stock[i] = a[order[i] - 1];
            if (stock[i] > 0) full.add(i);
        }
        List<Long> out = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int p = pos[x[i]];  // viz: event
            if (type[i] == 1) {
                if (stock[p] == 0) full.add(p);
                stock[p] += y[i];
                continue;
            }
            int power = y[i], left = p, right = p;
            for (int k = levels - 1; k >= 0; k--) {
                int step = 1 << k;
                if (left >= step && table[k][left - step] <= power) left -= step;
                if (right < table[k].length && table[k][right] <= power) right += step;
            }
            long total = 0;
            Integer at = full.ceiling(left);
            while (at != null && at <= right) {
                total += stock[at];
                stock[at] = 0;
                full.remove(at);
                at = full.ceiling(left);
            }
            out.add(total);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], u = new int[m], v = new int[m], w = new int[m];
        int[] type = new int[q], x = new int[q], y = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long t : collectWood(n, m, q, a, u, v, w, type, x, y)) sb.append(t).append('\n');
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
