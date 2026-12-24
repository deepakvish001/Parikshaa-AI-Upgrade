import java.io.*;
import java.util.*;

public class Main {
    static long leastMinutes(int[] t, int k, int c) {
        int n = t.length;
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            int slow = 0;
            long low = Long.MAX_VALUE;
            for (int j = i - 1; j >= 0 && j >= i - k; j--) {
                slow = Math.max(slow, t[j]);
                low = Math.min(low, best[j] + slow);
            }
            best[i] = low + c;  // viz: order
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int c = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(leastMinutes(t, k, c));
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
