import java.io.*;
import java.util.*;

public class Main {
    // primes holds k primes. Return the n-th lucky number.
    static long nthJersey(int n, int k, int[] primes) {
        long[] lucky = new long[n];
        lucky[0] = 1;
        int[] at = new int[k];
        long[] product = new long[k];
        for (int j = 0; j < k; j++) product[j] = primes[j];
        for (int size = 1; size < n; size++) {
            long best = product[0];
            for (int j = 1; j < k; j++) best = Math.min(best, product[j]);
            lucky[size] = best;  // viz: take
            for (int j = 0; j < k; j++) {
                if (product[j] == best) product[j] = primes[j] * lucky[++at[j]];
            }
        }
        return lucky[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] primes = new int[k];
        for (int j = 0; j < k; j++) primes[j] = in.nextInt();
        System.out.println(nthJersey(n, k, primes));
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
