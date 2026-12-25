import java.io.*;
import java.util.*;

public class Main {
    // panel j has weight[j] and is needed by the checks in checks[j] (numbered from 1).
    static long openCost(int[] d, int[] weight, int[][] checks) {
        int n = d.length, size = 1 << n, full = size - 1;
        long[] inside = new long[size], best = new long[size];
        for (int j = 0; j < weight.length; j++) {
            int mask = 0;
            for (int x : checks[j]) mask |= 1 << (x - 1);
            inside[mask] += weight[j];
        }
        for (int b = 0; b < n; b++)
            for (int mask = 0; mask < size; mask++)
                if ((mask >> b & 1) == 1) inside[mask] += inside[mask ^ (1 << b)];
        for (int mask = 1; mask < size; mask++) {
            long outside = inside[full] - inside[full ^ mask], low = Long.MAX_VALUE;
            for (int j = 0; j < n; j++) {
                if ((mask >> j & 1) == 0) continue;
                int rest = mask ^ (1 << j);
                low = Math.min(low, best[rest] + d[j] * (outside - inside[rest]));
            }
            best[mask] = low;  // viz: set
        }
        return best[full];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] d = new int[n], weight = new int[m];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[][] checks = new int[m][];
        for (int j = 0; j < m; j++) {
            weight[j] = in.nextInt();
            checks[j] = new int[in.nextInt()];
            for (int t = 0; t < checks[j].length; t++) checks[j][t] = in.nextInt();
        }
        System.out.println(openCost(d, weight, checks));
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
