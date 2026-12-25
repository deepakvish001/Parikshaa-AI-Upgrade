import java.io.*;
import java.util.*;

public class Main {
    static int findBoss(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }

    // Road j joins a[j] and b[j] with heat w[j]. Return the n totals for k = 1..n.
    static long[] labDamage(int n, int[] a, int[] b, int[] w) {
        int[] boss = new int[n + 1], size = new int[n + 1], heat = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            boss[i] = i;
            size[i] = 1;
        }
        long[] order = new long[w.length];
        for (int j = 0; j < w.length; j++) order[j] = ((long) w[j] << 20) | j;
        Arrays.sort(order);
        long[] best = new long[n + 1], paths = new long[n], totals = new long[n];
        long everything = 0;
        int count = 0;
        for (long code : order) {
            int j = (int) (code & 1048575);
            int x = findBoss(boss, a[j]), y = findBoss(boss, b[j]);
            if (x == y) continue;
            long stepX = (long) size[x] * (w[j] - heat[x]);
            long stepY = (long) size[y] * (w[j] - heat[y]);
            everything += stepX + stepY;
            long keep = Math.max(best[x] + stepX, best[y] + stepY);
            long drop = Math.min(best[x] + stepX, best[y] + stepY);
            paths[count++] = drop;  // viz: merge
            if (size[x] < size[y]) {
                int t = x;
                x = y;
                y = t;
            }
            boss[y] = x;
            size[x] += size[y];
            heat[x] = w[j];
            best[x] = keep;
        }
        paths[count] = best[findBoss(boss, 1)];
        Arrays.sort(paths);
        for (int k = 0; k < n; k++) {
            everything -= paths[n - 1 - k];
            totals[k] = everything;
        }
        return totals;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m], w = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
            w[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : labDamage(n, a, b, w)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
