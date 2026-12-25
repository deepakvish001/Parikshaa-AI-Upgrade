import java.io.*;
import java.util.*;

public class Main {
    // a singers and b drummers. Return the number of splits modulo 1000000007.
    static long countLineups(int a, int b) {
        long mod = 1000000007L;
        int top = Math.max(a, b);
        long[] row = new long[top + 1];
        long[] first = null, second = null;
        row[0] = 1;
        for (int n = 1; n <= top; n++) {
            for (int k = n; k >= 1; k--) row[k] = (k * row[k] + row[k - 1]) % mod;  // viz: row
            row[0] = 0;
            if (n == a) first = row.clone();
            if (n == b) second = row.clone();
        }
        long total = 0, ways = 1;
        for (int k = 1; k <= Math.min(a, b); k++) {
            ways = ways * k % mod;
            total = (total + ways * first[k] % mod * second[k]) % mod;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(countLineups(a, b));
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
