import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest dist[i] / speed[j].
    static double kthTime(int[] dist, int[] speed, long k) {
        java.util.Arrays.sort(dist);
        double low = 0, high = 0;
        for (int s : speed) {
            high = Math.max(high, (double) dist[dist.length - 1] / s);  // viz: rider
        }
        for (int it = 0; it < 60; it++) {
            double mid = (low + high) / 2;
            long pairs = 0;
            for (int s : speed) {
                double reach = mid * s;
                int a = 0, b = dist.length;
                while (a < b) {
                    int c = (a + b) / 2;
                    if (dist[c] <= reach) a = c + 1;
                    else b = c;
                }
                pairs += a;
            }
            if (pairs >= k) high = mid;
            else low = mid;
        }
        return high;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[] dist = new int[n], speed = new int[m];
        for (int i = 0; i < n; i++) dist[i] = in.nextInt();
        for (int i = 0; i < m; i++) speed[i] = in.nextInt();
        System.out.println(String.format(java.util.Locale.US, "%.9f", kthTime(dist, speed, k)));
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
