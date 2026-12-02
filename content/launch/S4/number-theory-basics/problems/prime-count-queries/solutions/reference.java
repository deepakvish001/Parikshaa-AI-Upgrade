import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] ns = new int[q];
        int m = 1;
        for (int i = 0; i < q; i++) {
            ns[i] = in.nextInt();
            m = Math.max(m, ns[i]);
        }
        // isPrime[x] is true when x is prime. 0 and 1 are not prime.
        boolean[] isPrime = new boolean[m + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = false;
        isPrime[1] = false;
        for (long p = 2; p * p <= m; p++) {
            if (isPrime[(int) p]) {
                // Start at p * p (64-bit): the smaller multiples were crossed by smaller primes.
                for (long j = p * p; j <= m; j += p) isPrime[(int) j] = false;  // viz: cross
            }
        }
        // cnt[x] = how many primes are in 1..x.
        int[] cnt = new int[m + 1];
        for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + (isPrime[x] ? 1 : 0);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            out.append(cnt[ns[i]]).append('\n');  // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
