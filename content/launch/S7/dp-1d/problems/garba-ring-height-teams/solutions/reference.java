import java.io.*;
import java.util.*;

public class Main {
    static long leastUneven(int[] h, int k) {
        int n = h.length;
        long big = 1000000000000L;
        long answer = big;
        int[] line = new int[n];
        long[] cost = new long[n + 1];
        for (int shift = 0; shift < Math.min(k, n); shift++) {
            for (int i = 0; i < n; i++) line[i] = h[(i - shift + n) % n];
            for (int i = 1; i <= n; i++) cost[i] = big;
            for (int i = 2; i <= n; i++) {
                int high = line[i - 1], low = line[i - 1];
                for (int j = i - 2; j >= 0 && j >= i - k; j--) {
                    high = Math.max(high, line[j]);
                    low = Math.min(low, line[j]);
                    cost[i] = Math.min(cost[i], cost[j] + high - low);
                }
            }
            answer = Math.min(answer, cost[n]);  // viz: start
        }
        return answer >= big ? -1 : answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(leastUneven(h, k));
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
