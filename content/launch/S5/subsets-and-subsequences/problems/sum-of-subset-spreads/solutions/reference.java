import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long spreadSum(long[] a) {
        int n = a.length;
        // After sorting, the max of a subset is its item with the largest index, the min the smallest.
        Arrays.sort(a);  // viz: sort
        // pow2[j] = 2^j mod MOD, built by doubling.
        long[] pow2 = new long[n];
        pow2[0] = 1;
        for (int j = 1; j < n; j++) pow2[j] = pow2[j - 1] * 2 % MOD;
        long total = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            // x is the max in 2^i subsets and the min in 2^(n - 1 - i) subsets.
            long up = pow2[i];
            long down = pow2[n - 1 - i];
            // up - down can be negative, and % in Java keeps the sign: add MOD to make it 0..MOD-1.
            long diff = ((up - down) % MOD + MOD) % MOD;
            total = (total + x % MOD * diff) % MOD;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(spreadSum(a));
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
