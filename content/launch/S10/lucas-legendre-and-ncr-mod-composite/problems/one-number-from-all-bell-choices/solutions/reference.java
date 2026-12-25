import java.io.*;
import java.util.*;

public class Main {
    // Return {E, remainder of M modulo p^e}.
    static long[] productRow(long n, long p, int e) {
        long q = 1;
        for (int i = 0; i < e; i++) q *= p;
        long phi = q - q / p;
        long total = 0;
        for (long power = p; power <= n; power *= p) total += (n / power) * (power - 1 - n % power);
        long result = 1;
        long step = 2 % phi, shift = (phi - (n + 1) % phi) % phi;
        for (long limit = n; limit > 0; limit /= p) {
            for (long r = 1; r < q && r <= limit; r++) {
                if (r % p == 0) continue;
                long terms = (limit - r) / q + 1;
                long c = terms % (2 * phi);
                long numbers = c * r + q * (c * (c - 1) / 2);
                long times = (step * (numbers % phi) + shift * c) % phi;
                for (long base = r; times > 0; times >>= 1, base = base * base % q)
                    if ((times & 1) == 1) result = result * base % q;
            }
            step = step * p % phi;  // viz: level
        }
        return new long[] {total, result % q};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong(), p = in.nextLong();
            int e = in.nextInt();
            long[] answer = productRow(n, p, e);
            System.out.println(answer[0] + " " + answer[1]);
        }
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
