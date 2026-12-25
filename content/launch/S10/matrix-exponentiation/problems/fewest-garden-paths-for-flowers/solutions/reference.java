import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = -1000000000000000000L;

    static long[] join(long[] row, long[][] matrix, long cap) {
        int k = row.length;
        long[] out = new long[k];
        Arrays.fill(out, NONE);
        for (int m = 0; m < k; m++) {
            if (row[m] < 0) continue;
            for (int c = 0; c < k; c++)
                if (matrix[m][c] >= 0) out[c] = Math.max(out[c], Math.min(cap, row[m] + matrix[m][c]));
        }
        return out;
    }

    // paths[i] = {u, v, w} with plots numbered from 1.
    static long fewestPaths(int k, long[][] paths, long target) {
        long[][] step = new long[k][k];
        for (long[] row : step) Arrays.fill(row, NONE);
        for (long[] p : paths) {
            int u = (int) p[0] - 1, v = (int) p[1] - 1;
            step[u][v] = Math.max(step[u][v], Math.min(p[2], target));
        }
        long[][][] levels = new long[57][][];
        for (int level = 0; level < 57; level++) {
            levels[level] = step;
            long[][] next = new long[k][];
            for (int i = 0; i < k; i++) next[i] = join(step[i], step, target);
            step = next;
        }
        long[] row = new long[k];
        Arrays.fill(row, NONE);
        row[0] = 0;
        long walked = 0;
        for (int j = 56; j >= 0; j--) {
            long[] longer = join(row, levels[j], target);
            long most = NONE;
            for (long x : longer) most = Math.max(most, x);
            if (most < target) {
                row = longer;
                walked += 1L << j;  // viz: jump
            }
        }
        return walked == (1L << 57) - 1 ? -1 : walked + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        long target = in.nextLong();
        long[][] paths = new long[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) paths[i][j] = in.nextLong();
        System.out.println(fewestPaths(k, paths, target));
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
