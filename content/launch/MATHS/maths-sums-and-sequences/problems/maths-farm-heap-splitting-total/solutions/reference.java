import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long upTo(long n) {
        long total = 0;
        long power = 2;
        for (int level = 1; power / 2 < n; level++) {
            long first = power / 2 + 1;
            long last = Math.min(power, n);
            long count = last - first + 1;
            long x = first + last, y = count;
            if (x % 2 == 0) x /= 2;
            else y /= 2;
            long series = (x % MOD) * (y % MOD) % MOD;
            long block = ((level + 1) * series - (power % MOD) * (count % MOD) % MOD + MOD * (level + 1)) % MOD;
            total = (total + block) % MOD;  // viz: block
            power *= 2;
        }
        return total;
    }

    // Return (E(l) + ... + E(r)) modulo 1000000007.
    static long totalMinutes(long l, long r) {
        return (upTo(r) - upTo(l - 1) + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long l = in.nextLong();
            long r = in.nextLong();
            out.append(totalMinutes(l, r)).append('\n');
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
