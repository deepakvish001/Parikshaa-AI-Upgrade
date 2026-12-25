import java.io.*;
import java.util.*;

public class Main {
    static long[] stopCounts(long n, int p) {
        int[][] small = new int[p][];
        for (int d = 0; d < p; d++) {
            small[d] = new int[d + 1];
            small[d][0] = 1;
            small[d][d] = 1;
            for (int j = 1; j < d; j++) small[d][j] = (small[d - 1][j - 1] + small[d - 1][j]) % p;
        }
        long[] ways = new long[p];
        ways[1] = 1;
        for (long rest = n; rest > 0; rest /= p) {
            int d = (int) (rest % p);
            long[] next = new long[p];
            for (int j = 0; j <= d; j++) {
                int c = small[d][j];  // viz: pick
                for (int x = 1; x < p; x++) next[x * c % p] += ways[x];
            }
            ways = next;
        }
        long used = 0;
        for (int x = 1; x < p; x++) used += ways[x];
        ways[0] = n + 1 - used;
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int p = in.nextInt();
        long[] counts = stopCounts(n, p);
        StringBuilder out = new StringBuilder();
        for (int x = 0; x < p; x++) out.append(counts[x]).append(x + 1 < p ? " " : "\n");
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
