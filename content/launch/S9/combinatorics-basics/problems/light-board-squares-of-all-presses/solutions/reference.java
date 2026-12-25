import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % 1000000007)
            if ((e & 1) == 1) r = r * b % 1000000007;
        return r;
    }

    static long sumSquares(int[] x) {
        final long M = 1000000007;
        int n = x.length;
        int used = 0;
        int[] always = new int[30], without = new int[30];
        Arrays.fill(always, (1 << 30) - 1);
        for (int v : x) {
            used |= v;
            for (int b = 0; b < 30; b++) {
                if ((v >> b & 1) == 1) always[b] &= v;
                else without[b] |= v;
            }
        }
        long half = power(2, n - 1), quarter = n >= 2 ? power(2, n - 2) : 0, total = 0;
        for (int b = 0; b < 30; b++)
            for (int c = 0; c < 30; c++) {
                if ((used >> b & 1) == 0 || (used >> c & 1) == 0) continue;
                boolean twins = (always[b] >> c & 1) == 1 && (without[b] >> c & 1) == 0;
                long sets = twins ? half : quarter;
                total = (total + (1L << (b + c)) % M * sets) % M;  // viz: pair
            }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        System.out.println(sumSquares(x));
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
