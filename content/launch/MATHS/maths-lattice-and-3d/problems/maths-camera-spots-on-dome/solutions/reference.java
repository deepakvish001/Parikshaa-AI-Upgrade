import java.io.*;
import java.util.*;

public class Main {
    // queries[i] = {lo, hi}. Return one count per query.
    static long[] countSpots(int R, int[][] queries) {
        int top = 2 * R;
        int[] spf = new int[top + 1];
        for (int p = 2; p <= top; p++)
            if (spf[p] == 0)
                for (int m = p; m <= top; m += p)
                    if (spf[m] == 0) spf[m] = p;
        long[] ring = new long[R + 1];
        ring[R] = 1;
        for (int z = 0; z < R; z++) {
            int a = R - z, b = R + z;
            long ways = 4;
            while (a > 1 || b > 1) {
                int p = 0;
                if (a > 1) p = spf[a];
                if (b > 1 && (p == 0 || spf[b] < p)) p = spf[b];
                int e = 0;
                while (a > 1 && a % p == 0) { a /= p; e++; }
                while (b > 1 && b % p == 0) { b /= p; e++; }
                if (p % 4 == 1) ways *= e + 1;
                else if (p % 4 == 3 && e % 2 == 1) ways = 0;
            }
            ring[z] = ways;  // viz: ring
        }
        long[] below = new long[2 * R + 2];
        for (int z = -R; z <= R; z++) below[z + R + 1] = below[z + R] + ring[Math.abs(z)];
        long[] answer = new long[queries.length];
        for (int i = 0; i < queries.length; i++)
            answer[i] = below[queries[i][1] + R + 1] - below[queries[i][0] + R];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), q = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] ask : queries) {
            ask[0] = in.nextInt();
            ask[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : countSpots(R, queries)) out.append(v).append('\n');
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
