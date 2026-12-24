import java.io.*;
import java.util.*;

public class Main {
    static int[] offerSavings(int n, int[][] quotes, int[][] offers) {
        int[] up = new int[n + 1], paid = new int[n + 1], size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            paid[i] = 1000000000;
            size[i] = 1;
        }
        Arrays.sort(quotes, (a, b) -> Integer.compare(a[2], b[2]));
        for (int[] e : quotes) {
            int u = e[0], v = e[1];
            while (up[u] != u) u = up[u];
            while (up[v] != v) v = up[v];
            if (u == v) continue;
            if (size[u] > size[v]) {
                int t = u;
                u = v;
                v = t;
            }
            up[u] = v;
            paid[u] = e[2];  // viz: join
            size[v] += size[u];
        }
        int[] savings = new int[offers.length];
        for (int i = 0; i < offers.length; i++) {
            int u = offers[i][0], v = offers[i][1], dearest = 0;
            while (u != v) {
                if (paid[u] > paid[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                dearest = paid[u];
                u = up[u];
            }
            savings[i] = Math.max(0, dearest - offers[i][2]);
        }
        return savings;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] quotes = new int[m][3], offers = new int[q][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) quotes[i][j] = in.nextInt();
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) offers[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : offerSavings(n, quotes, offers)) out.append(x).append('\n');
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
