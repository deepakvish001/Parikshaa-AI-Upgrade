import java.io.*;
import java.util.*;

public class Main {
    // queries[k] is {l, r, j, s}, cooks numbered from 1. Return {a, b} per query, {-1, 0} for an impossible taste.
    static long[][] whoCooked(int[] w, int[] p, int[][] queries) {
        int n = w.length;
        long[] salty = new long[n + 1];
        long[] fine = new long[n + 1];
        for (int i = 0; i < n; i++) {
            salty[i + 1] = salty[i] + (long) w[i] * p[i];
            fine[i + 1] = fine[i] + (long) w[i] * (100 - p[i]);
        }
        long[][] out = new long[queries.length][];
        for (int k = 0; k < queries.length; k++) {
            int l = queries[k][0], r = queries[k][1], j = queries[k][2];
            long[] pre = queries[k][3] == 1 ? salty : fine;
            long total = pre[r] - pre[l - 1];  // viz: ask
            if (total == 0) {
                out[k] = new long[] {-1, 0};
                continue;
            }
            long own = pre[j] - pre[j - 1];
            long g = own, h = total;
            while (h != 0) {
                long rest = g % h;
                g = h;
                h = rest;
            }
            out[k] = new long[] {own / g, total / g};
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] w = new int[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[][] queries = new int[q][4];
        for (int k = 0; k < q; k++)
            for (int i = 0; i < 4; i++) queries[k][i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long[] answer : whoCooked(w, p, queries)) {
            if (answer[0] < 0) text.append("-1\n");
            else text.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
        System.out.print(text);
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
