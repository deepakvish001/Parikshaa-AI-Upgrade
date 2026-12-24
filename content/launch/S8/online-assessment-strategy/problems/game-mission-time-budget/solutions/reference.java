import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total points within T minutes.
    static long bestScore(int T, int[] a, int[] p, int[] b, int[] q) {
        long[] best = new long[T + 1];
        long score = 0;
        for (int i = 0; i < a.length; i++) {
            for (int t = T; t >= a[i]; t--) {
                best[t] = Math.max(best[t], best[t - a[i]] + p[i]);
                if (t >= b[i]) best[t] = Math.max(best[t], best[t - b[i]] + q[i]);
            }
            score = best[T];  // viz: mission
        }
        return score;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] a = new int[n], p = new int[n], b = new int[n], q = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            p[i] = in.nextInt();
            b[i] = in.nextInt();
            q[i] = in.nextInt();
        }
        System.out.println(bestScore(T, a, p, b, q));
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
