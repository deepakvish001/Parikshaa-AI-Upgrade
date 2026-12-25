import java.io.*;
import java.util.*;

public class Main {
    static int[] depthOf;
    static int[][] up;
    static int lca(int x, int y) {
        if (depthOf[x] < depthOf[y]) {
            int swap = x;
            x = y;
            y = swap;
        }
        for (int level = 0, gap = depthOf[x] - depthOf[y]; gap > 0; level++, gap >>= 1)
            if ((gap & 1) != 0) x = up[level][x];
        if (x == y) return x;
        for (int level = 15; level >= 0; level--)
            if (up[level][x] != up[level][y]) {
                x = up[level][x];
                y = up[level][y];
            }
        return up[0][x];
    }
    static int dist(int x, int y) {
        return depthOf[x] + depthOf[y] - 2 * depthOf[lca(x, y)];
    }
    static int joinPoint(int x, int y, int z) {
        int best = lca(x, y);
        for (int other : new int[] {lca(x, z), lca(y, z)})
            if (depthOf[other] > depthOf[best]) best = other;
        return best;
    }
    // parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
    static long[] meetTimes(int n, int[] parent, int q, int[] a, int[] b, int[] s, int[] c, int[] d, int[] t) {
        depthOf = new int[n + 1];
        up = new int[16][n + 1];
        up[0][1] = 1;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            depthOf[i] = depthOf[parent[i]] + 1;
        }
        for (int level = 1; level < 16; level++)
            for (int i = 1; i <= n; i++) up[level][i] = up[level - 1][up[level - 1][i]];
        long[] answers = new long[q];
        for (int j = 0; j < q; j++) {
            int u = a[j], v = b[j];
            int x = joinPoint(u, v, c[j]);
            int y = joinPoint(u, v, d[j]);
            long meet = -1;
            if (x != y || dist(c[j], x) + dist(x, d[j]) == dist(c[j], d[j])) {  // viz: shared
                int toX = dist(u, x), toY = dist(u, y);
                long bina = (long) t[j] + dist(c[j], x);
                if (toX < toY) {
                    if (s[j] + (long) toX == bina) meet = 2 * bina;
                } else {
                    long aman = (long) s[j] + toY;
                    int length = toX - toY;
                    if (Math.abs(aman - bina) <= length) meet = aman + bina + length;
                }
            }
            answers[j] = meet;  // viz: night
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] night = new int[6][q];
        for (int j = 0; j < q; j++)
            for (int k = 0; k < 6; k++) night[k][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long meet : meetTimes(n, parent, q, night[0], night[1], night[2], night[3], night[4], night[5]))
            out.append(meet).append('\n');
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
