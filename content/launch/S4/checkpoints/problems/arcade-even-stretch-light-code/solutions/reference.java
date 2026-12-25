import java.io.*;
import java.util.*;

public class Main {
    // Count the blocks of even length whose XOR is k.
    static long countEvenMatches(int k, int[] a) {
        int[][] seen = new int[2][1 << 17];
        seen[0][0] = 1;
        int prefix = 0;
        long total = 0;
        for (int i = 1; i <= a.length; i++) {
            prefix ^= a[i - 1];
            total += seen[i % 2][prefix ^ k];  // viz: round
            seen[i % 2][prefix]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countEvenMatches(k, a));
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
