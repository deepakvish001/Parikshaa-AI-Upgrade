import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Too slow: tries every k from 1 to n. Correct, but for n near 10^10 that is
    // 10^10 calls of gcdOf, far beyond the time limit.
    static long countCoprime(long n) {
        long count = 0;
        for (long k = 1; k <= n; k++) {
            if (gcdOf(k, n) == 1) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(countCoprime(n)).append('\n');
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
