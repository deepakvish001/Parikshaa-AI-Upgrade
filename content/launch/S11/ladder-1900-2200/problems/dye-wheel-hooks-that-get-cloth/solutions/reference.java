import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // Return the number of hooks of a wheel of size m that get at least one cloth.
    static long usedHooks(long m, long[] steps) {
        ArrayList<Long> primes = new ArrayList<>(), divisors = new ArrayList<>();
        long rest = m;
        for (long d = 2; d * d <= rest; d++) {
            if (rest % d != 0) continue;
            primes.add(d);
            while (rest % d == 0) rest /= d;
        }
        if (rest > 1) primes.add(rest);
        divisors.add(1L);
        for (long p : primes) {
            int old = divisors.size();
            for (int i = 0; i < divisors.size(); i++) {
                long x = divisors.get(i);
                if (i < old && x % p == 0) continue;
                if (m % (x * p) == 0) divisors.add(x * p);
            }
        }
        long[] all = new long[divisors.size()];
        for (int i = 0; i < all.length; i++) all[i] = divisors.get(i);
        Arrays.sort(all);
        boolean[] marked = new boolean[all.length];
        for (long s : steps) {
            marked[Arrays.binarySearch(all, common(s, m))] = true;  // viz: step
        }
        long total = 0;
        for (int i = 0; i < all.length; i++) {
            long g = all[i];
            for (long p : primes)
                if (g % p == 0 && marked[Arrays.binarySearch(all, g / p)]) marked[i] = true;
            if (!marked[i]) continue;
            long size = m / g;
            for (long p : primes)
                if (size % p == 0) size -= size / p;
            total += size;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong();
        int n = in.nextInt();
        long[] steps = new long[n];
        for (int i = 0; i < n; i++) steps[i] = in.nextLong();
        System.out.println(usedHooks(m, steps));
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
