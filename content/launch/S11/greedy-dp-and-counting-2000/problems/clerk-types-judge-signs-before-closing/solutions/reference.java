import java.io.*;
import java.util.*;

public class Main {
    static int bestValue(int T, int[] a, int[] b, int[] v) {
        int n = a.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> Integer.compare(a[i] < b[i] ? a[i] : 1000 - b[i], a[j] < b[j] ? a[j] : 1000 - b[j]));
        int[][] dp = new int[T + 1][T + 1];
        for (int[] row : dp) Arrays.fill(row, -1);
        dp[0][0] = 0;
        int best = 0;
        for (int i : order) {
            int need = a[i] + b[i];  // viz: take
            for (int clerk = T - need; clerk >= 0; clerk--) {
                for (int judge = clerk; judge <= T; judge++) {
                    if (dp[clerk][judge] < 0) continue;
                    int typed = clerk + a[i];
                    int sign = Math.max(judge, typed) + b[i];
                    if (sign > T) continue;
                    dp[typed][sign] = Math.max(dp[typed][sign], dp[clerk][judge] + v[i]);
                    best = Math.max(best, dp[typed][sign]);
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] a = new int[n], b = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(bestValue(T, a, b, v));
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
