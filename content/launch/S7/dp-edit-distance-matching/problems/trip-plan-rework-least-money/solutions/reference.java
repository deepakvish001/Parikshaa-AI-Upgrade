import java.io.*;
import java.util.*;

public class Main {
    static long reworkCost(int[] a, int[] b, long f) {
        int m = b.length;
        long[] prev = new long[m + 1];
        for (int j = 0; j <= m; j++) prev[j] = j * f;
        for (int i = 1; i <= a.length; i++) {
            long[] cur = new long[m + 1];
            cur[0] = i * f;
            for (int j = 1; j <= m; j++) {
                long best = prev[j - 1] + Math.abs(a[i - 1] - b[j - 1]);
                best = Math.min(best, prev[j] + f);
                cur[j] = Math.min(best, cur[j - 1] + f);
            }
            prev = cur;  // viz: row
        }
        return prev[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long f = in.nextLong();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        System.out.println(reworkCost(a, b, f));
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
