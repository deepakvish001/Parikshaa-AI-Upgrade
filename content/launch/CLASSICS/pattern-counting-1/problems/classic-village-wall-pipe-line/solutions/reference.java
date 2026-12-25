import java.io.*;
import java.util.*;

public class Main {
    // rows[r] holds the widths of row r from left to right.
    static int fewestCut(int[][] rows) {
        java.util.HashMap<Integer, Integer> joints = new java.util.HashMap<>();
        int best = 0;
        for (int[] row : rows) {
            int x = 0;
            for (int i = 0; i + 1 < row.length; i++) {
                x += row[i];
                int now = joints.merge(x, 1, Integer::sum);  // viz: joint
                if (now > best) best = now;
            }
        }
        return rows.length - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[][] rows = new int[m][];
        for (int r = 0; r < m; r++) {
            rows[r] = new int[in.nextInt()];
            for (int i = 0; i < rows[r].length; i++) rows[r][i] = in.nextInt();
        }
        System.out.println(fewestCut(rows));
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
