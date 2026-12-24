import java.io.*;
import java.util.*;

public class Main {
    static long bestHaul(int n, int m, int r, int[] catches) {
        long[] pre = new long[n + 1];
        long[] best = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + catches[i];
        long start = -1000000000000000L;
        for (int i = 1; i <= n; i++) {
            best[i] = best[i - 1];
            int j = i - m;
            if (j >= 0) {
                start = Math.max(start, best[Math.max(0, j - r)] - pre[j]);
                best[i] = Math.max(best[i], start + pre[i]);  // viz: end
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int r = in.nextInt();
        int[] catches = new int[n];
        for (int i = 0; i < n; i++) catches[i] = in.nextInt();
        System.out.println(bestHaul(n, m, r, catches));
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
