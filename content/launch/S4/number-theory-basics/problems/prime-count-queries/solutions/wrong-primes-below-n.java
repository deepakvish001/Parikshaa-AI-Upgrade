import java.io.*;
import java.util.*;

// Mistake: the prefix array is shifted, cnt[i + 1] = cnt[i] + isPrime[i], so cnt[n] counts the
// primes below n. When n itself is prime the answer is 1 too small.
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
        boolean[] isPrime = new boolean[m + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = false;
        isPrime[1] = false;
        for (long p = 2; p * p <= m; p++) {
            if (isPrime[(int) p]) {
                for (long j = p * p; j <= m; j += p) isPrime[(int) j] = false;
            }
        }
        int[] cnt = new int[m + 1];
        for (int i = 0; i < m; i++) cnt[i + 1] = cnt[i] + (isPrime[i] ? 1 : 0);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(cnt[ns[i]]).append('\n');
        System.out.print(out);
    }
}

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
