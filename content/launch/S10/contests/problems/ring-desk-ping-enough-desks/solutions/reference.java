import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<Long> primesOf(long n) {
        ArrayList<Long> found = new ArrayList<>();
        for (long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
            if (n % d == 0) {
                found.add(d);
                while (n % d == 0) n /= d;
            }
        }
        if (n > 1) found.add(n);
        return found;
    }

    static long countSteps(long n, long K, long m) {
        ArrayList<Long> primes = primesOf(n);
        ArrayList<Long> divisors = new ArrayList<>();
        divisors.add(1L);
        for (long p : primes) {
            int before = divisors.size();
            for (long power = p; n % power == 0; power *= p)
                for (int i = 0; i < before; i++) divisors.add(divisors.get(i) * power);
        }
        Collections.sort(divisors);
        long total = 0;
        long[] terms = new long[1 << primes.size()];
        for (long g : divisors) {
            if (g > n / m) break;
            long rest = n / g;
            int size = 1;
            terms[0] = 1;
            for (long p : primes) {
                if (rest % p != 0) continue;
                for (int i = 0; i < size; i++) terms[size + i] = -terms[i] * p;
                size *= 2;
            }
            long upto = K / g, part = 0;
            for (int i = 0; i < size; i++) part += upto / terms[i];
            total += part;  // viz: group
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong();
            long K = in.nextLong();
            long m = in.nextLong();
            System.out.println(countSteps(n, K, m));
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
