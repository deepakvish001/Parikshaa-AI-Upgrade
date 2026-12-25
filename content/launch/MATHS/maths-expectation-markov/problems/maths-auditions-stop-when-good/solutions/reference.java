import java.io.*;
import java.util.*;

public class Main {
    // w[i] cards have quality v[i]. For each cost return the best expected gain as {num, den} in lowest terms.
    static long[][] bestGains(long[] v, long[] w, long[] costs) {
        int m = v.length;
        long[][] rows = new long[m][];
        for (int i = 0; i < m; i++) rows[i] = new long[] {v[i], w[i]};
        Arrays.sort(rows, (x, y) -> Long.compare(y[0], x[0]));
        long[] cnt = new long[m + 1], total = new long[m + 1], needed = new long[m];
        for (int i = 0; i < m; i++) {
            needed[i] = total[i] - rows[i][0] * cnt[i];
            cnt[i + 1] = cnt[i] + rows[i][1];
            total[i + 1] = total[i] + rows[i][0] * rows[i][1];
        }
        long[][] answers = new long[costs.length][];
        for (int j = 0; j < costs.length; j++) {
            long budget = costs[j] * cnt[m];
            int low = 0, high = m;
            while (high - low > 1) {
                int mid = (low + high) / 2;
                if (needed[mid] <= budget) low = mid;
                else high = mid;
            }
            long num = total[high] - budget, den = cnt[high];
            long x = Math.abs(num), y = den;
            while (y != 0) {
                long r = x % y;
                x = y;
                y = r;
            }
            answers[j] = new long[] {num / x, den / x};  // viz: cost
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] v = new long[m], w = new long[m], costs = new long[q];
        for (int i = 0; i < m; i++) {
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) costs[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] answer : bestGains(v, w, costs)) out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        System.out.print(out);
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
