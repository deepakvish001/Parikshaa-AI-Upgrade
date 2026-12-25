import java.io.*;
import java.util.*;

public class Main {
    // h: the panel heights. Return the number of good orders modulo 998244353.
    static int countRows(int n, int K, int[] h) {
        final long M = 998244353;
        int[] a = h.clone();
        Arrays.sort(a);
        int top = 0;
        for (int x : a) top += x;
        long[][] ways = new long[n + 2][top + 1];
        ways[0][0] = 1;
        for (int i = 0; i < n; i++) {
            int x = a[n - 1 - i];
            long[][] fresh = new long[n + 2][top + 1];
            for (int j = 0; j <= Math.min(i, n - i + 1); j++)
                for (int s = 0; s <= top; s++) {
                    long v = ways[j][s];
                    if (v == 0) continue;
                    fresh[j + 1][s] = (fresh[j + 1][s] + v * (j + 1)) % M;  // viz: put
                    if (j >= 1 && s + x <= top) fresh[j][s + x] = (fresh[j][s + x] + v * 2 * j) % M;
                    if (j >= 2 && s + 2 * x <= top) fresh[j - 1][s + 2 * x] = (fresh[j - 1][s + 2 * x] + v * (j - 1)) % M;
                }
            ways = fresh;
        }
        long answer = 0;
        for (int s = K; s <= top; s++) answer = (answer + ways[1][s]) % M;
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(countRows(n, K, h));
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
