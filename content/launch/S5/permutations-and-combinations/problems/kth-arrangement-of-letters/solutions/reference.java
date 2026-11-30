import java.io.*;
import java.util.*;

public class Main {
    // pool is a sorted string of different letters, 1 <= k <= pool.length()!.
    // Returns the k-th arrangement (1-based) of these letters in dictionary order.
    // fact[m] = m! fits in a long for m <= 20.
    static String kthArrangement(String pool, long k, long[] fact) {
        int m = pool.length();
        if (m == 0) {
            return "";  // viz: base
        }
        long block = fact[m - 1];
        int idx = (int) ((k - 1) / block);
        char first = pool.charAt(idx);  // viz: pick
        String rest = pool.substring(0, idx) + pool.substring(idx + 1);
        return first + kthArrangement(rest, k - idx * block, fact);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] fact = new long[21];
        fact[0] = 1;
        for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            char[] c = in.next().toCharArray();
            long k = in.nextLong();
            Arrays.sort(c);
            out.append(kthArrangement(new String(c), k, fact)).append('\n');
        }
        System.out.print(out);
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
