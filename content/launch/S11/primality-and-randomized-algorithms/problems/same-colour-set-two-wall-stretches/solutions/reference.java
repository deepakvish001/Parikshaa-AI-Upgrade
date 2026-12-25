import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[] code;
    static int[] many;

    static void add(int i, long value, int one) {
        for (; i <= n; i += i & -i) {
            code[i] ^= value;
            many[i] += one;
        }
    }

    // queries[k] = {l1, r1, l2, r2}. Return one number per query.
    static int[] compareStretches(int[] colour, int[][] queries) {
        n = colour.length;
        int q = queries.length;
        int[] head = new int[n + 1], next = new int[2 * q], left = new int[2 * q];
        Arrays.fill(head, -1);
        for (int slot = 0; slot < 2 * q; slot++) {
            int k = slot / 2, side = 2 * (slot % 2);
            int r = queries[k][side + 1];
            left[slot] = queries[k][side];
            next[slot] = head[r];
            head[r] = slot;
        }
        SplittableRandom rng = new SplittableRandom();
        long[] mark = new long[100001];
        for (int c = 0; c <= 100000; c++) mark[c] = rng.nextLong();
        code = new long[n + 1];
        many = new int[n + 1];
        int[] last = new int[100001];
        long[] gotCode = new long[2 * q];
        int[] gotMany = new int[2 * q];
        for (int r = 1; r <= n; r++) {
            int c = colour[r - 1];
            if (last[c] > 0) add(last[c], mark[c], -1);
            add(r, mark[c], 1);
            last[c] = r;
            for (int slot = head[r]; slot >= 0; slot = next[slot]) {
                long value = 0;
                int total = 0;
                for (int i = r; i > 0; i &= i - 1) {
                    value ^= code[i];
                    total += many[i];
                }
                for (int i = left[slot] - 1; i > 0; i &= i - 1) {
                    value ^= code[i];
                    total -= many[i];
                }
                gotCode[slot] = value;
                gotMany[slot] = total;  // viz: stretch
            }
        }
        int[] answers = new int[q];
        for (int k = 0; k < q; k++)
            answers[k] = gotCode[2 * k] == gotCode[2 * k + 1] && gotMany[2 * k] == gotMany[2 * k + 1] ? gotMany[2 * k] : -1;
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] colour = new int[n];
        for (int i = 0; i < n; i++) colour[i] = in.nextInt();
        int[][] queries = new int[q][4];
        for (int[] s : queries)
            for (int k = 0; k < 4; k++) s[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : compareStretches(colour, queries)) out.append(a).append('\n');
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
