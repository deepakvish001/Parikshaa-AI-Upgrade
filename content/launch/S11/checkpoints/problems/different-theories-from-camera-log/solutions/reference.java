import java.io.*;
import java.util.*;

public class Main {
    // log holds the n place codes. Return the count modulo 1000000007.
    static long countTheories(int n, int[] log) {
        long mod = 1000000007L;
        long[] end = new long[100001];
        long total = 0;
        for (int code : log) {
            long fresh = (1 + total - end[code] + mod) % mod;
            total = (total - end[code] + fresh + mod) % mod;  // viz: add
            end[code] = fresh;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] log = new int[n];
        for (int i = 0; i < n; i++) log[i] = in.nextInt();
        System.out.println(countTheories(n, log));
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
