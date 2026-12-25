import java.io.*;
import java.util.*;

public class Main {
    static long[][] stormReport(int n, int[][] lines, int[] failed) {
        long INF = 1000000000000L;
        long[][] d = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        boolean[] down = new boolean[lines.length + 1];
        for (int e : failed) down[e] = true;
        for (int i = 0; i < lines.length; i++) {
            int u = lines[i][0] - 1, v = lines[i][1] - 1, w = lines[i][2];
            if (!down[i + 1] && u != v && w < d[u][v]) d[u][v] = d[v][u] = w;
        }
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        long[][] report = new long[failed.length][2];
        for (int t = failed.length - 1; t >= 0; t--) {
            long cut = 0, total = 0;
            for (int x = 0; x < n; x++)
                for (int y = x + 1; y < n; y++) {
                    if (d[x][y] >= INF) cut++;
                    else total += d[x][y];
                }
            report[t] = new long[] {cut, total};  // viz: count
            int[] l = lines[failed[t] - 1];
            long[] a = d[l[0] - 1].clone(), b = d[l[1] - 1].clone();
            for (int x = 0; x < n; x++) {
                for (int y = 0; y < n; y++) d[x][y] = Math.min(d[x][y], Math.min(a[x] + l[2] + b[y], b[x] + l[2] + a[y]));  // viz: repair
            }
        }
        return report;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[m][3];
        for (int[] l : lines) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        int[] failed = new int[q];
        for (int i = 0; i < q; i++) failed[i] = in.nextInt();
        for (long[] r : stormReport(n, lines, failed)) System.out.println(r[0] + " " + r[1]);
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
