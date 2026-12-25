import java.io.*;
import java.util.*;

public class Main {
    static long maxEarning(int[] pay, int k) {
        final long none = -1000000000000L;
        long[] best = new long[k + 1];
        Arrays.fill(best, none);
        best[0] = 0;
        for (int money : pay) {
            long[] after = new long[k + 1];
            Arrays.fill(after, none);
            for (int heat = 0; heat <= k; heat++) {
                int cool = Math.max(0, heat - 2);
                after[cool] = Math.max(after[cool], best[heat]);
                if (heat < k) after[heat + 1] = Math.max(after[heat + 1], best[heat] + money);
            }
            best = after;  // viz: day
        }
        long answer = 0;
        for (long value : best) answer = Math.max(answer, value);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] pay = new int[n];
        for (int i = 0; i < n; i++) pay[i] = in.nextInt();
        System.out.println(maxEarning(pay, k));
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
