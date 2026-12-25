import java.io.*;
import java.util.*;

public class Main {
    static boolean canCross(long[] stones) {
        int n = stones.length;
        boolean[][] can = new boolean[n][n + 2];
        can[0][0] = true;
        boolean any = false;
        for (int i = 1; i < n; i++) {
            boolean here = false;
            for (int j = 0; j < i; j++) {
                long gap = stones[i] - stones[j];
                if (gap > j + 1) continue;
                int d = (int) gap;
                if (can[j][d] || can[j][d - 1] || can[j][d + 1]) {
                    can[i][d] = true;
                    here = true;
                }
            }
            any = here;  // viz: stone
        }
        return any;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] stones = new long[n];
        for (int i = 0; i < n; i++) stones[i] = in.nextLong();
        System.out.println(canCross(stones) ? "YES" : "NO");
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
