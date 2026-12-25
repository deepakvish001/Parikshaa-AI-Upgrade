import java.io.*;
import java.util.*;

public class Main {
    static List<Long> primesOf(long n) {
        List<Long> found = new ArrayList<>();
        for (long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
            if (n % d != 0) continue;
            found.add(d);
            while (n % d == 0) n /= d;
        }
        if (n > 1) found.add(n);
        return found;
    }

    static long totient(long n) {
        long result = n;
        for (long q : primesOf(n)) result -= result / q;
        return result;
    }

    static long power(long b, long e, long m) {
        long r = 1 % m;
        b %= m;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % m;
            b = b * b % m;
            e >>= 1;
        }
        return r;
    }

    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // Return {-1}, or {number of full keys, first full key from x}.
    static long[] rotaKey(long m, long x) {
        List<Long> ps = primesOf(m);
        boolean cyclic = m == 2 || m == 4 || (ps.size() == 1 && ps.get(0) > 2) || (ps.size() == 2 && ps.get(0) == 2 && m % 4 != 0);
        if (!cyclic) return new long[] {-1};
        long n = totient(m);
        List<Long> qs = primesOf(n);
        long g = x;
        while (true) {
            boolean full = common(g, m) == 1;
            for (int i = 0; full && i < qs.size(); i++) full = power(g, n / qs.get(i), m) != 1;
            if (full) break;
            g = g + 1 < m ? g + 1 : 1;
        }
        return new long[] {totient(n), g};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long m = in.nextLong();
            long x = in.nextLong();
            long[] res = rotaKey(m, x);
            System.out.println(res.length == 1 ? "-1" : res[0] + " " + res[1]);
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
