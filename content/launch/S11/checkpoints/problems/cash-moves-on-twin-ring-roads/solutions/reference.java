import java.io.*;
import java.util.*;

public class Main {
    static long[] columnBlock(int p, int s, int w, int g, int h) {
        long[] cost = new long[4];
        for (int a = 0; a < 4; a++) {
            int x = a & 1, y = a >> 1;
            cost[a] = x == 0 ? Math.max(p, 0) : Math.max(-p, 0);
            cost[a] += y == 0 ? Math.max(s, 0) : Math.max(-s, 0);
            if (x != y) cost[a] += w;
        }
        long[] ring = {0, g, h, g + h};
        long[] out = new long[16];
        for (int a = 0; a < 4; a++)
            for (int b = 0; b < 4; b++) out[a * 4 + b] = cost[a] + ring[a ^ b];
        return out;
    }

    static void joinBlocks(long[] a, long[] b, long[] out) {
        for (int i = 0; i < 4; i++)
            for (int j = 0; j < 4; j++) {
                long best = a[i * 4] + b[j];
                for (int m = 1; m < 4; m++) best = Math.min(best, a[i * 4 + m] + b[m * 4 + j]);
                out[i * 4 + j] = best;
            }
    }

    // columns[i] = {p, s, w, g, h}; changes[j] = {i, p, s, w, g, h}, i is 1-based.
    static long[] bestDeliveries(int[][] columns, int[][] changes) {
        int n = columns.length, size = 1;
        while (size < n) size *= 2;
        long[][] tree = new long[2 * size][16];
        for (int i = n; i < size; i++)
            for (int a = 0; a < 16; a++) tree[size + i][a] = a % 5 == 0 ? 0 : 1000000000000000L;
        for (int i = 0; i < n; i++) {
            int[] c = columns[i];
            tree[size + i] = columnBlock(c[0], c[1], c[2], c[3], c[4]);  // viz: leaf
        }
        for (int node = size - 1; node > 0; node--) joinBlocks(tree[2 * node], tree[2 * node + 1], tree[node]);
        long[] answers = new long[changes.length];
        for (int j = 0; j < changes.length; j++) {
            int[] c = changes[j];
            int node = size + c[0] - 1;
            tree[node] = columnBlock(c[1], c[2], c[3], c[4], c[5]);
            for (node /= 2; node > 0; node /= 2) joinBlocks(tree[2 * node], tree[2 * node + 1], tree[node]);
            long[] root = tree[1];
            answers[j] = Math.min(Math.min(root[0], root[5]), Math.min(root[10], root[15]));  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] columns = new int[n][5];
        for (int[] c : columns)
            for (int k = 0; k < 5; k++) c[k] = in.nextInt();
        int[][] changes = new int[q][6];
        for (int[] c : changes)
            for (int k = 0; k < 6; k++) c[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long answer : bestDeliveries(columns, changes)) out.append(answer).append('\n');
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
