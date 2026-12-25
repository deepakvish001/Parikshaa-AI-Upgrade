import java.io.*;
import java.util.*;

public class Main {
    // n students, a club of k, of which d hold named posts. Return the number of clubs modulo 1000000007.
    static long countClubs(int n, int k, int d) {
        long mod = 1000000007L;
        if (k > n) return 0;
        int freeCount = n - d, plain = k - d;
        long[] row = new long[freeCount + 1];
        row[0] = 1;
        for (int i = 1; i <= freeCount; i++) {
            for (int j = i; j > 0; j--) row[j] = (row[j] + row[j - 1]) % mod;
            row[0] = 1;  // viz: row
        }
        long ways = row[plain];
        for (int post = 0; post < d; post++) {
            ways = ways * (n - post) % mod;  // viz: post
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int d = in.nextInt();
        System.out.println(countClubs(n, k, d));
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
