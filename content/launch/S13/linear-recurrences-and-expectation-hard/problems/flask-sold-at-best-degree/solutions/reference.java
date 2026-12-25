import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // cost[i] is the gas at degree i (cost[0] is not used). Return one pair {X, Y} for each start.
    static long[][] bestPlans(long[] price, long[] cost, int[] starts) {
        int n = price.length - 1, size = 0;
        long[] h = new long[n + 1], y = new long[n + 1];
        for (int i = 1; i < n; i++) h[i + 1] = 2 * h[i] - h[i - 1] + 2 * cost[i];
        for (int i = 0; i <= n; i++) y[i] = price[i] - h[i];
        int[] hull = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            if (price[i] < 0) continue;
            while (size > 1) {
                int a = hull[size - 2], b = hull[size - 1];
                if ((y[b] - y[a]) * (i - b) > (y[i] - y[b]) * (b - a)) break;
                size--;
            }
            hull[size++] = i;  // viz: site
        }
        long[][] answer = new long[starts.length][];
        for (int t = 0; t < starts.length; t++) {
            int s = starts[t], at = Arrays.binarySearch(hull, 0, size, s);
            if (at >= 0) {
                answer[t] = new long[] {price[s], 1};
                continue;
            }
            int b = hull[-at - 1], a = hull[-at - 2];
            long top = (y[a] + h[s]) * (b - a) + (y[b] - y[a]) * (s - a);
            long g = common(Math.abs(top), b - a);
            answer[t] = new long[] {top / g, (b - a) / g};
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] price = new long[n + 1], cost = new long[n];
        for (int i = 0; i <= n; i++) price[i] = in.nextLong();
        for (int i = 1; i < n; i++) cost[i] = in.nextLong();
        int[] starts = new int[q];
        for (int i = 0; i < q; i++) starts[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] f : bestPlans(price, cost, starts)) out.append(f[0]).append(' ').append(f[1]).append('\n');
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
