import java.io.*;
import java.util.*;

public class Main {
    static long[] join(long[] p, long[] r) {
        return new long[] {Math.min(p[0] + r[0], p[1] + r[2]), Math.min(p[0] + r[1], p[1] + r[3]),
                           Math.min(p[2] + r[0], p[3] + r[2]), Math.min(p[2] + r[1], p[3] + r[3])};
    }

    static long[] leaf(long letters, long counter, long van) {
        return new long[] {letters, letters, counter + Math.min(letters, van), counter};
    }

    // changes[k] = {i, x, y, z} with i from 1. Return the answer after each change.
    static long[] sortedLetters(int[] a, int[] c, int[] w, int[][] changes) {
        int n = a.length, size = 1;
        while (size < n) size *= 2;
        long far = 1000000000000000000L;
        long[][] node = new long[2 * size][];
        Arrays.fill(node, new long[] {0, far, far, 0});
        for (int k = 0; k < n; k++) node[size + k] = leaf(a[k], c[k], w[k]);  // viz: leaf
        for (int k = size - 1; k > 0; k--) node[k] = join(node[2 * k], node[2 * k + 1]);
        long[] answer = new long[changes.length];
        for (int t = 0; t < changes.length; t++) {
            int k = size + changes[t][0] - 1;
            node[k] = leaf(changes[t][1], changes[t][2], changes[t][3]);
            for (k /= 2; k > 0; k /= 2) node[k] = join(node[2 * k], node[2 * k + 1]);
            long best = Math.min(node[1][0], node[1][3]);  // viz: ring
            answer[t] = best;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], c = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] changes = new int[q][4];
        for (int[] change : changes)
            for (int j = 0; j < 4; j++) change[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long best : sortedLetters(a, c, w, changes)) out.append(best).append('\n');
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
