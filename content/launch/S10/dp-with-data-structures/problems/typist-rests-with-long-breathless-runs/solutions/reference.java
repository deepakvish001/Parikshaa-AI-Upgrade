import java.io.*;
import java.util.*;

public class Main {
    static long minTiredness(int n, long K, long[] len, long[] cost) {
        long[] prefix = new long[n + 1], best = new long[n + 1];
        for (int i = 0; i < n; i++) {
            if (len[i] > K) return -1;
            prefix[i + 1] = prefix[i] + len[i];
        }
        int[] q = new int[n + 1];
        int head = 0, tail = 1;
        for (int i = 1; i <= n; i++) {
            while (prefix[i] - prefix[q[head]] > K) head++;
            best[i] = best[q[head]] + (i < n ? cost[i - 1] : 0);  // viz: take
            while (tail > head && best[q[tail - 1]] >= best[i]) tail--;
            q[tail++] = i;
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong();
        long[] len = new long[n];
        long[] cost = new long[n - 1];
        for (int i = 0; i < n; i++) len[i] = in.nextLong();
        for (int i = 0; i < n - 1; i++) cost[i] = in.nextLong();
        System.out.println(minTiredness(n, K, len, cost));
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
