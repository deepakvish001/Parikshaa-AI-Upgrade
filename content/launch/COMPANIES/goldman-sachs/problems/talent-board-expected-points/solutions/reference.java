import java.io.*;
import java.util.*;

public class Main {
    // Return the expected points modulo 1000000007.
    static long expectedBoard(int k, long[] score) {
        final long mod = 1000000007L;
        int n = score.length;
        long[] inv = new long[n + 2];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[(int) (mod % i)] % mod;
        long[] rank = score.clone();
        java.util.Arrays.sort(rank);
        long total = 0;
        int m = n;
        for (int i = n - 1; i >= 0; i--) {
            // position i from the top is index n - 1 - i in ascending order
            if (i == n - 1 || rank[n - 1 - i] != rank[n - 2 - i]) m = i + 1;
            total = (total + rank[n - 1 - i] * Math.min(k, m) % mod * inv[m]) % mod;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] score = new long[n];
        for (int i = 0; i < n; i++) score[i] = in.nextLong();
        System.out.println(expectedBoard(k, score));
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
