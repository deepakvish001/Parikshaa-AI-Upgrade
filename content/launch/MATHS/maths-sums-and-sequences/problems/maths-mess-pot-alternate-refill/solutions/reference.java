import java.io.*;
import java.util.*;

public class Main {
    // Return the sugar percent after n days.
    static double sweetness(int v, int b, int x0, int c1, int c2, long n) {
        double p = (double) b / v;
        double q = (double) (v - b) / v;
        double steady = (q * c1 + c2) / (1 + q);
        double x = steady + (x0 - steady) * Math.pow(q, (double) (2 * (n / 2)));  // viz: pairs
        if (n % 2 == 1) {
            x = q * x + p * c1;  // viz: odd
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int v = in.nextInt(), b = in.nextInt(), x0 = in.nextInt(), c1 = in.nextInt(), c2 = in.nextInt();
            long n = in.nextLong();
            out.append(String.format("%.6f%n", sweetness(v, b, x0, c1, c2, n)));
        }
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
