import java.io.*;
import java.util.*;

public class Main {
    // t[i] is the type of junction i, parent[i] its parent (i = 2..n). Return n values mod 998244353.
    static long[] workshopChance(int n, int[] t, int[] parent) {
        final long M = 998244353;
        long[] degree = new long[n + 1], topA = new long[n + 1], topB = new long[n + 1];
        long[] a = new long[n + 1], b = new long[n + 1], value = new long[n + 1];
        for (int v = 2; v <= n; v++) {
            degree[v]++;
            degree[parent[v]]++;
        }
        for (int v = n; v >= 1; v--) {
            if (t[v] != 0) {
                a[v] = t[v] == 1 ? 1 : 0;
            } else {
                long base = ((degree[v] - topB[v]) % M + M) % M, e = M - 2, inverse = 1;
                while (e > 0) {
                    if ((e & 1) == 1) inverse = inverse * base % M;
                    base = base * base % M;
                    e >>= 1;
                }
                a[v] = topA[v] % M * inverse % M;
                b[v] = inverse;
            }
            int p = parent[v];
            topA[p] += a[v];  // viz: fold
            topB[p] += b[v];
        }
        value[1] = a[1];
        for (int v = 2; v <= n; v++) value[v] = (a[v] + b[v] * value[parent[v]]) % M;
        long[] answer = new long[n];
        for (int v = 1; v <= n; v++) answer[v - 1] = value[v];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) t[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : workshopChance(n, t, parent)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
