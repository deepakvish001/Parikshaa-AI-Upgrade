import java.io.*;
import java.util.*;

public class Main {
    // day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Return {x, cost}.
    static long[] bestPlates(int n, long r, long[] d, long[] s, long[] w) {
        long low = 0, high = 0;
        for (long need : d) high = Math.max(high, need);
        while (low < high) {
            long mid = (low + high) / 2;
            long change = r * (2 * mid + 1);
            for (int i = 0; i < n; i++) change += d[i] <= mid ? w[i] : -s[i];
            if (change >= 0)  // viz: probe
                high = mid;
            else
                low = mid + 1;
        }
        long cost = r * low * low;
        for (int i = 0; i < n; i++) cost += d[i] > low ? s[i] * (d[i] - low) : w[i] * (low - d[i]);
        return new long[] {low, cost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long r = in.nextLong();
        long[] d = new long[n];
        long[] s = new long[n];
        long[] w = new long[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextLong();
            s[i] = in.nextLong();
            w[i] = in.nextLong();
        }
        long[] answer = bestPlates(n, r, d, s, w);
        System.out.println(answer[0] + " " + answer[1]);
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
