import java.io.*;
import java.util.*;

public class Main {
    // h[1..n]; par[i] is the older neighbour of village i >= 2. Return {roads, routes}.
    static long[] seesawDrive(int n, int[] h, int[] par) {
        int[][] length = new int[2][n + 1];
        long[][] count = new long[2][n + 1];
        Arrays.fill(count[0], 1);
        Arrays.fill(count[1], 1);
        int best = 0;
        long ways = 0;
        for (int c = n; c >= 2; c--) {
            int p = par[c];
            if (h[c] == h[p]) continue;
            int side = h[c] > h[p] ? 1 : 0;
            int arm = 1 + length[1 - side][c];  // viz: arm
            long num = count[1 - side][c];
            int have = length[side][p];
            long old = count[side][p];
            int total = have + arm;
            if (total > best) {
                best = total;
                ways = old * num;
            } else if (total == best) {
                ways += old * num;
            }
            if (arm > have) {
                length[side][p] = arm; count[side][p] = num;  // viz: keep
            } else if (arm == have) {
                count[side][p] = old + num;
            }
        }
        if (best == 0) return new long[] {0, n};
        return new long[] {best, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n + 1], par = new int[n + 1];
        for (int i = 1; i <= n; i++) h[i] = in.nextInt();
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        long[] answer = seesawDrive(n, h, par);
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
