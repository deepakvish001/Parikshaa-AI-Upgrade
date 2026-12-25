import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353;

    static long power(long b, long e) {
        long r = 1;
        b %= P;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % P;
            b = b * b % P;
            e >>= 1;
        }
        return r;
    }

    // Return the chance that all k gaps are at most M, modulo P.
    static long noLongGap(int k, long L, long M) {
        long[] inv = new long[k + 2];
        inv[1] = 1;
        for (int i = 2; i <= k; i++) {
            inv[i] = (P - P / i) * inv[(int) (P % i)] % P;  // viz: table
        }
        long share = power(L, P - 2);
        long total = 0, ways = 1;
        for (int j = 0; j <= k && j * M < L; j++) {
            long term = ways * power((L - j * M) * share % P, k - 1) % P;
            total = (j % 2 == 0 ? total + term : total - term + P) % P;  // viz: term
            if (j < k) ways = ways * (k - j) % P * inv[j + 1] % P;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long L = in.nextLong(), M = in.nextLong();
        System.out.println(noLongGap(k, L, M));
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
