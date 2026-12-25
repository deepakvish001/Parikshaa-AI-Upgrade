import java.io.*;
import java.util.*;

public class Main {
    // A half is packed in a long: worth of the two caves, kind of the nearer one, kind of the last one.
    static int first(long h) {
        return (int) (h >> 15 & 32767);
    }

    static int second(long h) {
        return (int) (h & 32767);
    }

    static long[][] keepHalves(int n, int[] kind, int[] worth, int[][] near) {
        // last[a]: the best five neighbours of a, of five different kinds
        int[][] last = new int[n + 1][5];
        int[] have = new int[n + 1];
        long[] order = new long[n];
        for (int i = 1; i <= n; i++) order[i - 1] = (long) worth[i] << 15 | i;
        Arrays.sort(order);
        for (int t = n - 1; t >= 0; t--) {
            int b = (int) (order[t] & 32767);
            for (int a : near[b]) {
                if (have[a] == 5 || kind[a] == kind[b]) continue;
                boolean fresh = true;
                for (int x = 0; x < have[a]; x++) if (kind[last[a][x]] == kind[b]) fresh = false;
                if (fresh) last[a][have[a]++] = b;
            }
        }
        long[][] halves = new long[n + 1][];
        long[] kept = new long[13];
        for (int u = 1; u <= n; u++) {
            long[] options = new long[near[u].length * 5];
            int size = 0;
            for (int a : near[u]) {
                if (kind[a] == kind[u]) continue;
                for (int x = 0; x < have[a]; x++) {
                    int b = last[a][x];
                    if (kind[b] != kind[u]) options[size++] = ((long) (worth[a] + worth[b]) << 15 | kind[a]) << 15 | kind[b];
                }
            }
            Arrays.sort(options, 0, size);
            int k = 0;
            for (int t = size - 1; t >= 0 && k < 13; t--) {
                int ka = first(options[t]), kb = second(options[t]), withA = 0, withB = 0;
                boolean same = false;
                for (int x = 0; x < k; x++) {
                    int p = first(kept[x]), q = second(kept[x]);
                    boolean a = p == ka || q == ka, b = p == kb || q == kb;
                    if (a) withA++;
                    if (b) withB++;
                    if (a && b) same = true;
                }
                if (!same && withA < 4 && withB < 4) kept[k++] = options[t];
            }
            halves[u] = Arrays.copyOf(kept, k);
        }
        return halves;
    }

    static int join(long[] left, long[] right, int ku, int kv, int two, int best) {
        // improve best with two halves that fit; two is the worth of the middle caves
        if (ku == kv || right.length == 0) return best;
        for (long p : left) {
            int w = two + (int) (p >> 30), a = first(p), b = second(p);
            if (w + (int) (right[0] >> 30) <= best) break;
            if (a == kv || b == kv) continue;
            for (long q : right) {
                int total = w + (int) (q >> 30), c = first(q), d = second(q);
                if (total <= best) break;
                if (c == ku || d == ku || c == a || c == b || d == a || d == b) continue;
                best = total;
                break;
            }
        }
        return best;
    }

    // kind[i] and worth[i] for i = 1..n, tunnel j joins from[j] and to[j]. Return the best total or -1.
    static int bestTour(int n, int[] kind, int[] worth, int[] from, int[] to) {
        int m = from.length;
        int[] degree = new int[n + 1];
        for (int j = 0; j < m; j++) {
            degree[from[j]]++;
            degree[to[j]]++;
        }
        int[][] near = new int[n + 1][];
        for (int i = 0; i <= n; i++) near[i] = new int[degree[i]];
        for (int j = 0; j < m; j++) {
            near[from[j]][--degree[from[j]]] = to[j];
            near[to[j]][--degree[to[j]]] = from[j];
        }
        long[][] halves = keepHalves(n, kind, worth, near);
        int best = -1;
        for (int j = 0; j < m; j++) {
            int u = from[j], v = to[j];
            best = join(halves[u], halves[v], kind[u], kind[v], worth[u] + worth[v], best);  // viz: middle
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] kind = new int[n + 1], worth = new int[n + 1], from = new int[m], to = new int[m];
        for (int i = 1; i <= n; i++) kind[i] = in.nextInt();
        for (int i = 1; i <= n; i++) worth[i] = in.nextInt();
        for (int j = 0; j < m; j++) {
            from[j] = in.nextInt();
            to[j] = in.nextInt();
        }
        System.out.println(bestTour(n, kind, worth, from, to));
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
