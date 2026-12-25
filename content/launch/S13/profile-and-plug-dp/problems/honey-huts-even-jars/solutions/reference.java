import java.io.*;
import java.util.*;

public class Main {
    // -1 in right or down: no road can be built there. Return the smallest price or -1.
    static long roadCost(int n, int m, int[][] jars, int[][] right, int[][] down) {
        final long far = 1000000000000000L;
        int size = 1 << m;
        // bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut
        long[] closed = new long[size], opened = new long[size];
        Arrays.fill(closed, far);
        closed[0] = 0;
        for (int i = 0; i < n; i++) {
            Arrays.fill(opened, far);
            for (int j = 0; j < m; j++) {
                int odd = jars[i][j] % 2;  // viz: hut
                long r = j + 1 < m && right[i][j] >= 0 ? right[i][j] : far;
                long d = i + 1 < n && down[i][j] >= 0 ? down[i][j] : far;
                int bit = 1 << j;
                for (int a = 0; a < size; a++) {
                    if ((a & bit) != 0) continue;
                    int b = a | bit;
                    long same = Math.min(closed[a], opened[b]), other = Math.min(closed[b], opened[a]);
                    if (odd == 1) {
                        long t = same;
                        same = other;
                        other = t;
                    }
                    closed[a] = same;
                    opened[b] = same + r + d;
                    opened[a] = other + r;
                    closed[b] = other + d;
                }
            }
        }
        return closed[0] < far ? closed[0] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] jars = new int[n][m], right = new int[n][m - 1], down = new int[n - 1][m];
        for (int[][] part : new int[][][] {jars, right, down})
            for (int[] row : part)
                for (int j = 0; j < row.length; j++) row[j] = in.nextInt();
        System.out.println(roadCost(n, m, jars, right, down));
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
