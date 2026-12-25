import java.io.*;
import java.util.*;

public class Main {
    static int[] turn(int[] v, char ch) {
        int x = v[0], y = v[1], z = v[2];
        if (ch == 'X') return new int[] {x, -z, y};
        if (ch == 'x') return new int[] {x, z, -y};
        if (ch == 'Y') return new int[] {z, y, -x};
        if (ch == 'y') return new int[] {-z, y, x};
        if (ch == 'Z') return new int[] {-y, x, z};
        return new int[] {y, -x, z};
    }

    // queries[i] = {l, r, x, y, z}. Return one final point per query.
    static int[][] finalSpots(String plan, int[][] queries) {
        int n = plan.length();
        int[][][] prefix = new int[n + 1][][];
        prefix[0] = new int[][] {{1, 0, 0}, {0, 1, 0}, {0, 0, 1}};
        for (int i = 0; i < n; i++) {
            char ch = plan.charAt(i);
            prefix[i + 1] = new int[][] {turn(prefix[i][0], ch), turn(prefix[i][1], ch), turn(prefix[i][2], ch)};  // viz: grow
        }
        int[][] answer = new int[queries.length][3];
        for (int m = 0; m < queries.length; m++) {
            int[] ask = queries[m];
            int[][] before = prefix[ask[0] - 1];
            int[][] after = prefix[ask[1]];
            int[] u = new int[3];
            for (int j = 0; j < 3; j++)
                u[j] = before[j][0] * ask[2] + before[j][1] * ask[3] + before[j][2] * ask[4];
            for (int i = 0; i < 3; i++)
                answer[m][i] = after[0][i] * u[0] + after[1][i] * u[1] + after[2][i] * u[2];  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String plan = in.next();
        int[][] queries = new int[q][5];
        for (int[] ask : queries) for (int i = 0; i < 5; i++) ask[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] p : finalSpots(plan, queries))
            out.append(p[0]).append(' ').append(p[1]).append(' ').append(p[2]).append('\n');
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
