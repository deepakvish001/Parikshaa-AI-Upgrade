import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i]: the two settings of bell i + 1. Return the two output lines, or "-1".
    static String setBells(int n, long[] a, long[] b) {
        long[] basis = new long[61];
        int[] owner = new int[61];
        java.util.Arrays.fill(owner, -1);
        long need = 0;
        for (long x : a) need ^= x;
        int rank = 0;
        for (int i = n - 1; i >= 0; i--) {
            long x = a[i] ^ b[i];
            while (x != 0) {
                int p = 63 - Long.numberOfLeadingZeros(x);
                if (basis[p] == 0) {
                    basis[p] = x;
                    owner[p] = i;
                    rank++;  // viz: insert
                    break;
                }
                x ^= basis[p];
            }
        }
        if (!reachable(need, 0, basis, owner)) return "-1";
        StringBuilder letters = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (reachable(need, i + 1, basis, owner)) {
                letters.append('A');  // viz: keep
            } else {
                need ^= a[i] ^ b[i];
                letters.append('B');  // viz: swap
            }
        }
        long ways = 1;
        for (int i = 0; i < n - rank; i++) ways = ways * 2 % 1000000007;
        return ways + "\n" + letters;
    }

    static boolean reachable(long x, int start, long[] basis, int[] owner) {
        while (x != 0) {
            int p = 63 - Long.numberOfLeadingZeros(x);
            if (owner[p] < start) return false;
            x ^= basis[p];
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        System.out.println(setBells(n, a, b));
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
