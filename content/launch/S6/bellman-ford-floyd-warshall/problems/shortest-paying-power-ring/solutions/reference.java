import java.io.*;
import java.util.*;

public class Main {
    static long[][] joinTables(long[][] a, long[][] b) {
        int n = a.length;
        long[][] c = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(c[i], Long.MAX_VALUE / 4);
            for (int k = 0; k < n; k++)
                for (int j = 0; j < n; j++) c[i][j] = Math.min(c[i][j], a[i][k] + b[k][j]);
        }
        return c;
    }

    static boolean pays(long[][] t) {
        for (int i = 0; i < t.length; i++)
            if (t[i][i] < 0) return true;
        return false;
    }

    static int shortestRing(int n, int[][] trades) {
        long INF = 1000000000000000L;
        long[][] one = new long[n][n];
        long[][] current = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(one[i], INF);
            Arrays.fill(current[i], INF);
            one[i][i] = 0;
            current[i][i] = 0;
        }
        for (int[] t : trades) one[t[0] - 1][t[1] - 1] = Math.min(one[t[0] - 1][t[1] - 1], t[2]);
        List<long[][]> powers = new ArrayList<>();
        powers.add(one);
        while ((1 << powers.size()) <= n) {
            powers.add(joinTables(powers.get(powers.size() - 1), powers.get(powers.size() - 1)));  // viz: double
        }
        int used = 0;
        for (int bit = powers.size() - 1; bit >= 0; bit--) {
            int step = 1 << bit;
            long[][] candidate = joinTables(current, powers.get(bit));  // viz: test
            if (!pays(candidate)) {
                current = candidate;
                used += step;  // viz: keep
            }
        }
        return used < n ? used + 1 : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] trades = new int[m][3];
        for (int[] t : trades) for (int j = 0; j < 3; j++) t[j] = in.nextInt();
        System.out.println(shortestRing(n, trades));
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
