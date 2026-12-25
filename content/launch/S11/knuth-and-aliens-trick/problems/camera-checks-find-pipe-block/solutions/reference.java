import java.io.*;
import java.util.*;

public class Main {
    // w[0..n-1] are the past counts of the joints. Return the least bill or -1.
    static long leastChecks(int n, int h, int[] w) {
        if (n > (1 << h)) return -1;
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + w[i];
        final long BIG = 1L << 60;
        long[][] old = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(old[i], BIG);
            old[i][i] = 0;
        }
        for (int depth = 1; depth <= Math.min(h, n - 1); depth++) {
            int half = 1 << (depth - 1);
            long[][] cur = new long[n][n];
            int[][] cut = new int[n][n];
            for (int i = 0; i < n; i++) {
                Arrays.fill(cur[i], BIG);
                cur[i][i] = 0;
                cut[i][i] = i;
            }
            for (int size = 2; size <= Math.min(2 * half, n); size++) {
                for (int i = 0; i + size <= n; i++) {
                    int j = i + size - 1;
                    int low = Math.max(cut[i][j - 1], j - half);
                    int high = Math.min(Math.min(cut[i + 1][j], i + half - 1), j - 1);
                    long best = BIG;
                    int where = low;
                    for (int k = low; k <= high; k++) {
                        long total = old[i][k] + old[k + 1][j];
                        if (total < best) {
                            best = total;
                            where = k;
                        }
                    }
                    cur[i][j] = best + before[j + 1] - before[i];  // viz: block
                    cut[i][j] = where;
                }
            }
            old = cur;
        }
        return old[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(leastChecks(n, h, w));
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
