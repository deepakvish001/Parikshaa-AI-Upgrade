import java.io.*;
import java.util.*;

public class Main {
    // Return the expected number of further spins, modulo 10^9 + 7.
    static long spinsLeft(int k, String w, String h) {
        final long mod = 1000000007;
        int m = w.length();
        int[] pi = new int[m + 1];
        int j = 0;
        for (int i = 1; i < m; i++) {
            while (j > 0 && w.charAt(i) != w.charAt(j)) j = pi[j];
            if (w.charAt(i) == w.charAt(j)) j++;
            pi[i + 1] = j;
        }
        j = 0;
        for (int i = 0; i < h.length(); i++) {
            while (j > 0 && h.charAt(i) != w.charAt(j)) j = pi[j];
            if (h.charAt(i) == w.charAt(j)) j++;  // viz: read
            if (j == m) return 0;
        }
        long[] value = new long[m + 1];
        long power = 1;
        for (int x = 1; x <= m; x++) {
            power = power * k % mod;
            value[x] = (power + value[pi[x]]) % mod;  // viz: chain
        }
        return (value[m] - value[j] + mod) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String w = in.next();
        String h = in.next();
        if (h.equals("-")) h = "";
        System.out.println(spinsLeft(k, w, h));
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
