import java.io.*;
import java.util.*;

public class Main {
    static long[] cheapestRopes(int n, long p, long[][] cost) {
        int size = 1 << n;
        long[] best = new long[size];
        long[] ways = new long[size];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        ways[0] = 1;
        for (int mask = 0; mask < size - 1; mask++) {
            if (ways[mask] == 0) continue;
            int row = Integer.bitCount(mask);  // viz: take
            for (int j = 0; j < n; j++) {
                if ((mask >> j & 1) != 0 || cost[row][j] < 0) continue;
                long total = best[mask] + cost[row][j] + p * Integer.bitCount(mask >> (j + 1));
                int to = mask | (1 << j);
                if (total < best[to]) {
                    best[to] = total;
                    ways[to] = ways[mask];
                } else if (total == best[to]) {
                    ways[to] += ways[mask];
                }
            }
        }
        if (ways[size - 1] == 0) return new long[] {-1, 0};
        return new long[] {best[size - 1], ways[size - 1]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong();
        long[][] cost = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = in.nextLong();
        long[] answer = cheapestRopes(n, p, cost);
        System.out.println(answer[0] + " " + answer[1]);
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
