import java.io.*;
import java.util.*;

public class Main {
    // people and par are indexed 1..n (par from 2). Return the total modulo 1000000007.
    static long totalRadioCalls(int n, int[] people, int[] par) {
        final long M = 1000000007L;
        long[] ways = new long[n + 1], one = new long[n + 1], two = new long[n + 1];
        long[] three = new long[n + 1], done = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            ways[i] = 1;
            one[i] = people[i] % M;
            two[i] = one[i] * one[i] % M;
            three[i] = two[i] * one[i] % M;
        }
        for (int v = n; v >= 2; v--) {
            int u = par[v];
            long a = ways[u], b = ways[v];
            long x1 = one[u], x2 = two[u], x3 = three[u];
            long y1 = one[v], y2 = two[v], y3 = three[v];
            done[u] = (2 * ((done[u] * b + done[v] * a) % M) + a * y3) % M;  // viz: close
            one[u] = (2 * x1 * b + a * y1) % M;
            two[u] = (2 * (x2 * b % M) + 2 * (x1 * y1 % M) + a * y2) % M;
            three[u] = (2 * (x3 * b % M) + 3 * (x2 * y1 % M) + 0 * (x1 * y2 % M) + a * y3) % M;  // viz: grow
            ways[u] = 2 * a * b % M;
        }
        return (done[1] + three[1]) % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] people = new int[n + 1], par = new int[n + 1];
        for (int i = 1; i <= n; i++) people[i] = in.nextInt();
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        System.out.println(totalRadioCalls(n, people, par));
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
