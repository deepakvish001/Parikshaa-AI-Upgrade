import java.io.*;
import java.util.*;

public class Main {
    // a holds the n grades. Return the number of plans modulo 998244353.
    static long sealPlans(int n, int K, long[] a) {
        final long MOD = 998244353;
        long[] ways = new long[n + 1], prefix = new long[n + 2], top = new long[n + 1];
        int[] lo = new int[n + 1], hi = new int[n + 1];
        ways[0] = 1;
        prefix[1] = 1;
        int front = 0, back = 0;
        long total = 0;
        for (int i = 1; i <= n; i++) {
            long grade = a[i - 1];
            int start = i - 1;
            while (back > front && top[back - 1] <= grade) {
                back--;
                start = lo[back];
                long sum = (prefix[hi[back] + 1] - prefix[lo[back]] + MOD) % MOD;
                total = (total - top[back] % MOD * sum % MOD + MOD) % MOD;
            }
            top[back] = grade;
            lo[back] = start;
            hi[back] = i - 1;
            total = (total + grade % MOD * ((prefix[i] - prefix[start] + MOD) % MOD)) % MOD;  // viz: push
            back++;
            int gone = i - K - 1;
            if (gone >= 0) {
                total = (total - top[front] % MOD * ways[gone] % MOD + MOD) % MOD;  // viz: drop
                lo[front]++;
                if (lo[front] > hi[front]) front++;
            }
            ways[i] = total;
            prefix[i + 1] = (prefix[i] + total) % MOD;
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(sealPlans(n, K, a));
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
