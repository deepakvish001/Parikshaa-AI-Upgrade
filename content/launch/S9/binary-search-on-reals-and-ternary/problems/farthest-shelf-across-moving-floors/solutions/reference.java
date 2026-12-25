import java.io.*;
import java.util.*;

public class Main {
    // Return the largest sideways distance, or -1.
    static double farthest(int[] h, int[] v, int T) {
        int n = h.length;
        int top = 0;
        for (int s : v) top = Math.max(top, s);
        double straight = 0;
        for (int i = 0; i < n; i++) {
            straight += (double) h[i] / v[i];  // viz: zone
        }
        if (straight > T) return -1;
        double low = 0, high = 2e10;
        for (int it = 0; it < 100; it++) {
            double u = (low + high) / 2, spent = 0;
            for (int i = 0; i < n; i++) {
                double r = (double) v[i] / top;
                spent += (double) h[i] / v[i] * Math.sqrt((1 + u * u) / (1 + (1 - r * r) * u * u));
            }
            if (spent <= T) low = u;
            else high = u;
        }
        double side = 0;
        for (int i = 0; i < n; i++) {
            double r = (double) v[i] / top;
            side += h[i] * r * low / Math.sqrt(1 + (1 - r * r) * low * low);
        }
        return side;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] h = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) {
            h[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        double answer = farthest(h, v, T);
        System.out.println(answer == -1 ? "-1" : String.format(java.util.Locale.US, "%.9f", answer));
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
