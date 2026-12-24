import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // Each report is {u, v, c}. Return one answer for each report.
    static long[] afterReports(int n, int[][] reports) {
        int[][] kept = new int[n + 1][];
        int size = 0;
        int[] parent = new int[n + 1];
        long[] answers = new long[reports.length];
        for (int k = 0; k < reports.length; k++) {
            int[] road = reports[k];
            int at = size;
            while (at > 0 && kept[at - 1][2] > road[2]) {
                kept[at] = kept[at - 1];
                at--;
            }
            kept[at] = road;
            size++;
            for (int i = 0; i <= n; i++) parent[i] = i;
            int chosen = 0;
            long total = 0;
            for (int i = 0; i < size; i++) {
                int[] e = kept[i];
                int a = find(parent, e[0]), b = find(parent, e[1]);
                if (a != b) {
                    parent[a] = b;
                    total += e[2];
                    kept[chosen++] = e;
                }
            }
            size = chosen;
            answers[k] = size == n - 1 ? total : -1;  // viz: report
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] reports = new int[q][3];
        for (int[] r : reports)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long a : afterReports(n, reports)) out.append(a).append('\n');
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
