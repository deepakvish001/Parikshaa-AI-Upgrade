import java.io.*;
import java.util.*;

public class Main {
    static int[] dsuOf;

    static int root(int x) {
        while (dsuOf[x] != x) x = dsuOf[x] = dsuOf[dsuOf[x]];
        return x;
    }

    // a[0] belongs to village 1. Return the number of pairs that can convoy.
    static long convoyPairs(int n, int m, int[] a, int[] u, int[] v, int[] w) {
        int[] size = new int[n + 1], head = new int[n + 1], tail = new int[n + 1], nxt = new int[n + 1];
        dsuOf = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            dsuOf[x] = head[x] = tail[x] = x;
            size[x] = 1;
        }
        long[] roads = new long[m];
        for (int i = 0; i < m; i++) roads[i] = (long) w[i] * 100000 + i;
        Arrays.sort(roads);
        List<int[]> merges = new ArrayList<>();
        for (long key : roads) {
            int i = (int) (key % 100000);
            int p = root(u[i]), r = root(v[i]);
            if (p == r) continue;
            if (size[p] < size[r]) { int t = p; p = r; r = t; }
            merges.add(new int[] {head[p], size[p], head[r], size[r], w[i]});  // viz: merge
            nxt[tail[p]] = head[r];
            tail[p] = tail[r];
            size[p] += size[r];
            dsuOf[r] = p;
        }
        int[] order = new int[n], pos = new int[n + 1];
        int count = 0;
        for (int r = 1; r <= n; r++)
            if (root(r) == r)
                for (int t = head[r]; t != 0; t = nxt[t]) {
                    order[count++] = t;
                    pos[t] = count;
                }
        long total = 0;
        List<int[]> asks = new ArrayList<>();
        for (int[] g : merges) {
            int lo = pos[g[0]], start = pos[g[2]] - 1;
            for (int k = start; k < start + g[3]; k++) {
                int need = g[4] - a[order[k] - 1];
                if (need <= 0) total += g[1];
                else asks.add(new int[] {need, lo, lo + g[1] - 1});
            }
        }
        asks.sort((p, q) -> Integer.compare(q[0], p[0]));
        long[] strong = new long[n];
        for (int t = 1; t <= n; t++) strong[t - 1] = (long) a[t - 1] * 100000 + t;
        Arrays.sort(strong);
        int[] tree = new int[n + 1];
        int k = n - 1;
        for (int[] q : asks) {
            while (k >= 0 && strong[k] / 100000 >= q[0])
                for (int i = pos[(int) (strong[k--] % 100000)]; i <= n; i += i & -i) tree[i]++;
            for (int i = q[2]; i > 0; i &= i - 1) total += tree[i];
            for (int i = q[1] - 1; i > 0; i &= i - 1) total -= tree[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], u = new int[m], v = new int[m], w = new int[m];
        for (int j = 0; j < n; j++) a[j] = in.nextInt();
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(convoyPairs(n, m, a, u, v, w));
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
