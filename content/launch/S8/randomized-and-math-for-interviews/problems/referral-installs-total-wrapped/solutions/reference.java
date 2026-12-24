import java.io.*;
import java.util.*;

public class Main {
    // Return (a + a*r + ... + a*r^(n-1)) % m.
    static long counterShows(long a, long r, long n, long m) {
        long total = 0, power = 1 % m;
        for (int at = 62; at >= 0; at--) {
            if ((n >> at) == 0) continue;
            total = total * (1 + power) % m;
            power = power * power % m;  // viz: bit
            if (((n >> at) & 1) == 1) {
                total = (total * r + 1) % m;
                power = power * r % m;
            }
        }
        return a % m * total % m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), r = in.nextLong(), n = in.nextLong(), m = in.nextLong();
            out.append(counterShows(a, r, n, m)).append('\n');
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
