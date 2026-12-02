import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] xs = new int[q];
        int m = 1;
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextInt();
            m = Math.max(m, xs[i]);
        }
        // cnt[k] = how many divisors k has, sig[k] = their sum. For x <= 2 * 10^5 the sum is at
        // most 833280, so int is enough. Every d is a divisor of exactly d, 2d, 3d, ...
        int[] cnt = new int[m + 1];
        int[] sig = new int[m + 1];
        for (int d = 1; d <= m; d++) {
            int top = m / d;  // viz: walk
            for (int k = d; k <= top * d; k += d) {
                cnt[k]++;
                sig[k] += d;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int x = xs[i];
            out.append(cnt[x]).append(' ').append(sig[x]).append('\n');  // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
