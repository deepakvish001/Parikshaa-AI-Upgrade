import java.io.*;
import java.util.*;

public class Main {
    static long[] sizes = new long[100];
    static long[][] ways = new long[101][41];

    static long upto(long x, int need, int n) {
        if (x <= 0) return 0;
        int i = n - 1;
        while (sizes[i] > x) i--;
        long total = 0;
        while (i >= 0 && need > 0) {
            if (sizes[i] <= x) {  // viz: size
                total += ways[i][need];
                x -= sizes[i];
                need--;
                i -= 2;
            } else {
                i--;
            }
        }
        return total + (need == 0 ? 1 : 0);
    }

    // queries[i] is {L, R, k}. Return the counts.
    static long[] countDoses(long[][] queries) {
        sizes[0] = 1;
        sizes[1] = 2;
        int n = 2;
        while (sizes[n - 1] <= 1000000000000000L) {
            sizes[n] = sizes[n - 1] + sizes[n - 2];
            n++;
        }
        for (int i = 0; i <= n; i++) ways[i][0] = 1;
        ways[1][1] = 1;
        for (int i = 2; i <= n; i++)
            for (int j = 1; j <= 40; j++) ways[i][j] = ways[i - 1][j] + ways[i - 2][j - 1];
        long[] res = new long[queries.length];
        for (int q = 0; q < queries.length; q++) {
            int k = (int) queries[q][2];
            res[q] = upto(queries[q][1], k, n) - upto(queries[q][0] - 1, k, n);
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[][] queries = new long[t][3];
        for (int i = 0; i < t; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : countDoses(queries)) out.append(v).append('\n');
        System.out.print(out);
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
