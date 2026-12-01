import java.io.*;
import java.util.*;

// Mistake: adds a[i] * (i + 1) * (n - i) into a long and takes the mod only at the end. One term
// can reach 10^9 * 10^10 = 10^19, above 2^63 - 1, so the long wraps and the remainder is wrong.
public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            total += x * (i + 1) * (n - i);
        }
        System.out.println((total % MOD + MOD) % MOD);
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
