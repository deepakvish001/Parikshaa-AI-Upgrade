import java.io.*;
import java.util.*;

public class Main {
    // up[i], crew[i], cost[i] belong to chamber i; index 0 is not used
    static long safestPlan(int n, int[] up, int[] crew, int[] cost) {
        final long INF = 1000000000000000L;
        long most = 1;
        for (int c : cost) most = Math.max(most, c);
        int far = 1;
        while ((far + 1L) * (far + 2) * (far + 2) <= 4 * most) far++;
        int width = far + 2;
        long[] joined = new long[(n + 1) * width], change = new long[(n + 1) * width];
        Arrays.fill(change, INF);
        long[] inside = new long[width], bill = new long[n + 1];
        for (int v = n; v >= 1; v--) {
            int at = v * width, above = up[v] * width;
            inside[0] = cost[v] + joined[at + 1];
            long best = inside[0];
            for (int k = 1; k <= far; k++) {
                inside[k] = (long) crew[v] * k * k + joined[at + k + 1] + change[at + k];
                best = Math.min(best, inside[k]);
            }
            bill[v] = best;  // viz: part
            if (v == 1) break;
            long later = best;  // what v pays when the refuge is one tunnel farther
            for (int k = far + 1; k >= 1; k--) {
                long pay = best;
                if (k <= far) pay = Math.min(pay, (long) crew[v] * k * k + joined[at + k + 1]);
                joined[above + k] += pay;
                change[above + k] = Math.min(change[above + k], inside[k - 1] - later);
                later = pay;
            }
        }
        return bill[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] up = new int[n + 1], crew = new int[n + 1], cost = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        for (int i = 1; i <= n; i++) crew[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        System.out.println(safestPlan(n, up, crew, cost));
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
