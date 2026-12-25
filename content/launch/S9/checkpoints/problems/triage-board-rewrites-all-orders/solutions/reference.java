import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    // Return the rewrites added over all n! orders, modulo 1000000007.
    static long totalRewrites(int[] s) {
        int n = s.length;
        int[] order = s.clone();
        Arrays.sort(order);
        long[] inverse = new long[n + 2];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = (M - (M / i) * inverse[(int) (M % i)] % M) % M;
        long factorial = 1;
        for (int i = 2; i <= n; i++) factorial = factorial * i % M;
        long total = 0;
        int first = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || order[i] != order[i - 1]) first = i;
            total = (total + factorial * inverse[n - first]) % M;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(totalRewrites(s));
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
