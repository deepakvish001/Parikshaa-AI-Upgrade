import java.io.*;
import java.util.*;

public class Main {
    // queries[k] holds {l, r, t} with l and r counted from 1.
    static long[] fewestOwn(int[] v, long[][] queries) {
        int n = v.length;
        int[][] before = new int[30][];
        long[][] total = new long[30][];
        int[][][] table = new int[30][][];
        for (int bits = 0; bits < 30; bits++) {
            int[] count = new int[n + 1];
            for (int i = 0; i < n; i++) count[i + 1] = count[i] + ((v[i] >> bits) == 1 ? 1 : 0);  // viz: group
            int size = count[n];
            if (size == 0) continue;
            before[bits] = count;
            total[bits] = new long[size + 1];
            table[bits] = new int[32 - Integer.numberOfLeadingZeros(size)][];
            table[bits][0] = new int[size];
            for (int i = 0, k = 0; i < n; i++)
                if ((v[i] >> bits) == 1) {
                    table[bits][0][k] = v[i];
                    total[bits][k + 1] = total[bits][k] + v[i];
                    k++;
                }
            for (int level = 1; level < table[bits].length; level++) {
                int half = 1 << (level - 1);
                int[] last = table[bits][level - 1];
                int[] row = new int[last.length - half];
                for (int i = 0; i < row.length; i++) row[i] = Math.min(last[i], last[i + half]);
                table[bits][level] = row;
            }
        }
        long[] answers = new long[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int l = (int) queries[k][0], r = (int) queries[k][1];
            long t = queries[k][2], own = 0, have = 0;
            for (int bits = 0; bits < 30 && have < t; bits++) {
                if (before[bits] == null) continue;
                int lo = before[bits][l - 1], hi = before[bits][r];
                if (lo == hi) continue;
                int level = 31 - Integer.numberOfLeadingZeros(hi - lo);
                long small = Math.min(table[bits][level][lo], table[bits][level][hi - (1 << level)]);
                if (have < small) {
                    long need = Math.min(small, t);
                    own += need - have;
                    have = need;
                }
                if (have >= t) break;
                have += total[bits][hi] - total[bits][lo];  // viz: join
            }
            if (have < t) own += t - have;
            answers[k] = own;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        long[][] queries = new long[q][3];
        for (int k = 0; k < q; k++)
            for (int j = 0; j < 3; j++) queries[k][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : fewestOwn(v, queries)) out.append(x).append('\n');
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
