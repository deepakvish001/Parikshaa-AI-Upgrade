import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % 1000000007)
            if ((e & 1) == 1) r = r * b % 1000000007;
        return r;
    }

    static long countSingleTop(int[] a) {
        final long M = 1000000007;
        int top = 0;
        for (int x : a) top = Math.max(top, x);
        int[] ends = new int[top + 1];
        for (int x : a) ends[x]++;
        long tall = a.length, low = 1, total = 0;
        for (int v = 1; v <= top; v++) {
            total = (total + tall * power(v - 1, tall - 1) % M * low) % M;  // viz: height
            tall -= ends[v];
            low = low * power(v, ends[v]) % M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countSingleTop(a));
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
