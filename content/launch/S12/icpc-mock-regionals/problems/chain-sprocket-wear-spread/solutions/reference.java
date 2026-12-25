import java.io.*;
import java.util.*;

public class Main {
    static long countCogs(long L, long k, long lo, long hi) {
        long[] primes = new long[50];
        int np = 0;
        long rest = L;
        for (long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            primes[np++] = p;
            while (rest % p == 0) rest /= p;
        }
        if (rest > 1) primes[np++] = rest;
        long[] divs = new long[10000];
        divs[0] = 1;
        int size = 1;
        for (int a = 0; a < np; a++) {
            int before = size;
            for (long power = primes[a]; L % power == 0; power *= primes[a])
                for (int i = 0; i < before; i++) divs[size++] = divs[i] * power;
        }
        Arrays.sort(divs, 0, size);
        long[] exact = new long[size];
        for (int i = 0; i < size; i++) exact[i] = hi / divs[i] - (lo - 1) / divs[i];
        for (int a = 0; a < np; a++)
            for (int i = 0; i < size; i++) {
                long d = divs[i];
                if (L / d % primes[a] != 0) continue;
                int j = Arrays.binarySearch(divs, 0, size, d * primes[a]);
                exact[i] -= exact[j];  // viz: peel
            }
        long limit = L / k, total = 0;
        for (int i = 0; i < size; i++)
            if (divs[i] <= limit) total += exact[i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long L = in.nextLong(), k = in.nextLong(), lo = in.nextLong(), hi = in.nextLong();
        System.out.println(countCogs(L, k, lo, hi));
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
