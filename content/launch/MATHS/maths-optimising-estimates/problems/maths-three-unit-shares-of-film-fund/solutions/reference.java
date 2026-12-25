import java.io.*;
import java.util.*;

public class Main {
    static long[] unitShares(long p, long q) {
        long count = 0, best = 0;
        for (long x = q / p + 1; x <= (3 * q - 1) / p; x++) {
            long n = p * x - q, d = q * x;
            for (long y = Math.max(x + 1, d / n + 1); y <= (2 * d - 1) / n; y++) {
                long over = n * y - d;
                if (d * y % over == 0) {  // viz: pair
                    long z = d * y / over;
                    count++;
                    if (best == 0 || z < best) best = z;
                }
            }
        }
        return new long[] {count, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        long q = in.nextLong();
        long[] answer = unitShares(p, q);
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
