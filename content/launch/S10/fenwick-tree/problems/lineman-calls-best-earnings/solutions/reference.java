import java.io.*;
import java.util.*;

public class Main {
    // calls[i] = {pole, pay} in order. Return the largest earning.
    static long bestEarnings(int n, long u, long d, int[][] calls) {
        int size = 100000;
        long[] low = new long[size + 1], high = new long[size + 1];
        Arrays.fill(low, Long.MIN_VALUE / 4);
        Arrays.fill(high, Long.MIN_VALUE / 4);
        long answer = 0;
        for (int[] call : calls) {
            int x = call[0];
            long a = Long.MIN_VALUE / 4, b = Long.MIN_VALUE / 4;
            for (int j = x; j > 0; j &= j - 1) a = Math.max(a, low[j]);
            for (int j = size + 1 - x; j > 0; j &= j - 1) b = Math.max(b, high[j]);
            long value = call[1] + Math.max(0, Math.max(a - u * x, b + d * x));  // viz: take
            answer = Math.max(answer, value);
            for (int j = x; j <= size; j += j & -j) low[j] = Math.max(low[j], value + u * x);
            for (int j = size + 1 - x; j <= size; j += j & -j) high[j] = Math.max(high[j], value - d * x);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long u = in.nextInt(), d = in.nextInt();
        int[][] calls = new int[n][2];
        for (int[] c : calls) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        System.out.println(bestEarnings(n, u, d, calls));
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
