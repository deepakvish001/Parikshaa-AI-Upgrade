import java.io.*;
import java.util.*;

public class Main {
    static List<long[]> factorise(long x) {
        List<long[]> out = new ArrayList<>();
        for (long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            if (e > 0) out.add(new long[] {p, e});
        }
        if (x > 1) out.add(new long[] {x, 1});
        return out;
    }

    // a * b mod m for m up to 10^12, without leaving 64 bits
    static long mulMod(long a, long b, long m) {
        long high = a * (b >> 20) % m;
        return ((high << 20) + a * (b & 1048575)) % m;
    }

    static long powMod(long b, long e, long m) {
        long r = 1 % m;
        b %= m;
        while (e > 0) {
            if ((e & 1) == 1) r = mulMod(r, b, m);
            b = mulMod(b, b, m);
            e >>= 1;
        }
        return r;
    }

    static long common(long a, long b) {
        return b == 0 ? a : common(b, a % b);
    }

    // Return {number of rounds, largest number of forwards before a round}.
    static long[] parcelRounds(long n, long k) {
        long wait = 0;
        List<long[]> groups = new ArrayList<>();
        groups.add(new long[] {1, 1});
        for (long[] pe : factorise(n)) {
            long p = pe[0], e = pe[1];
            if (k % p == 0) {
                long inside = 0, rest = k;
                while (rest % p == 0) {
                    rest /= p;
                    inside++;
                }
                wait = Math.max(wait, (e + inside - 1) / inside);
                continue;
            }
            long order = p - 1;
            for (long[] q : factorise(p - 1))
                while (order % q[0] == 0 && powMod(k, order / q[0], p) == 1) order /= q[0];
            List<long[]> steps = new ArrayList<>();
            steps.add(new long[] {1, 1});
            long power = 1, size = p - 1;
            for (int j = 1; j <= e; j++) {
                power *= p;
                if (powMod(k, order, power) != 1 % power) order *= p;
                steps.add(new long[] {size, order});  // viz: lift
                if (j < e) size *= p;
            }
            List<long[]> next = new ArrayList<>();
            for (long[] g : groups)
                for (long[] s : steps) next.add(new long[] {g[0] * s[0], g[1] / common(g[1], s[1]) * s[1]});
            groups = next;
        }
        long loops = 0;
        for (long[] g : groups) {
            loops += g[0] / g[1];  // viz: add
        }
        return new long[] {loops, wait};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            long[] answer = parcelRounds(n, k);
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
