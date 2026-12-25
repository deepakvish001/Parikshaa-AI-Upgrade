import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e, long p) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    // Return the number of ordered pairs (i, j), i != j, where key i can copy key j.
    static long countCopies(long p, long[] keys) {
        ArrayList<Long> primes = new ArrayList<>();
        long rest = p - 1;
        for (long q = 2; q * q <= rest; q++) {
            if (rest % q != 0) continue;
            primes.add(q);
            while (rest % q == 0) rest /= q;
        }
        if (rest > 1) primes.add(rest);
        TreeMap<Long, Long> howMany = new TreeMap<>();
        for (long key : keys) {
            long order = p - 1;
            for (long q : primes)
                while (order % q == 0 && power(key, order / q, p) == 1) order /= q;
            howMany.merge(order, 1L, Long::sum);  // viz: order
        }
        int d = howMany.size(), at = 0;
        long[] size = new long[d], many = new long[d];
        for (Map.Entry<Long, Long> e : howMany.entrySet()) {
            size[at] = e.getKey();
            many[at++] = e.getValue();
        }
        long total = 0;
        for (int i = 0; i < d; i++) {
            long inside = 0;
            for (int j = 0; j <= i; j++)
                if (size[i] % size[j] == 0) inside += many[j];
            total += many[i] * inside;
        }
        return total - keys.length;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        int n = in.nextInt();
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = in.nextLong();
        System.out.println(countCopies(p, keys));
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
