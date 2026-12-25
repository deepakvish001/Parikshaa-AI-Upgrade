import java.io.*;
import java.util.*;

public class Main {
    static long earliestFinish(int[] t, int[][] blocks) {
        int n = t.length, gaps = blocks.length + 1;
        long[] starts = new long[gaps], ends = new long[gaps];
        for (int g = 0; g + 1 < gaps; g++) {
            ends[g] = blocks[g][0];
            starts[g + 1] = blocks[g][1];
        }
        ends[gaps - 1] = 1000000000000000000L;
        int[][] jump = new int[n][gaps + 1];
        for (int i = 0; i < n; i++) {
            jump[i][gaps] = gaps - 1;
            for (int g = gaps - 1; g >= 0; g--) jump[i][g] = ends[g] - starts[g] >= t[i] ? g : jump[i][g + 1];
        }
        long[] best = new long[1 << n];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        for (int mask = 0; mask + 1 < (1 << n); mask++) {
            long now = best[mask];  // viz: set
            int low = 0, high = gaps - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                if (ends[mid] > now) high = mid;
                else low = mid + 1;
            }
            long start = Math.max(now, starts[low]), end = ends[low];
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0) continue;
                long done = start + t[i];
                if (done > end) done = starts[jump[i][low + 1]] + t[i];
                best[mask | 1 << i] = Math.min(best[mask | 1 << i], done);
            }
        }
        return best[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[][] blocks = new int[m][2];
        for (int j = 0; j < m; j++) {
            blocks[j][0] = in.nextInt();
            blocks[j][1] = in.nextInt();
        }
        System.out.println(earliestFinish(t, blocks));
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
