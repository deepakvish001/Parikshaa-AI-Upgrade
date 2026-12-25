import java.io.*;
import java.util.*;

public class Main {
    static long[] add, low, high, lost, edge;

    static long within(long v, long lo, long hi) {
        return v < lo ? lo : v > hi ? hi : v;
    }

    static void leaf(int i, long people, long stock) {
        add[i] = people - stock;
        high[i] = people;
        lost[i] = Math.max(0, people - stock);
        edge[i] = Math.max(0, stock - people);
    }

    static void join(int i) {
        int a = 2 * i, b = a + 1;
        long mid = within(add[a], low[a], high[a]);
        long start = Math.min(mid, edge[b]), top = Math.min(high[a], edge[b]);
        lost[i] = lost[a] + lost[b] - start;
        edge[i] = edge[a] + top - start;
        add[i] = add[a] + add[b];
        low[i] = within(low[a] + add[b], low[b], high[b]);
        high[i] = within(high[a] + add[b], low[b], high[b]);  // viz: join
    }
    // changes[i] = {s, x, y}: size s now has x actors and y costumes. Return one number per change.
    static long[] leftUndressed(int n, long[] p, long[] c, long[][] changes) {
        int half = 1;
        while (half < n) half *= 2;
        add = new long[2 * half];
        low = new long[2 * half];
        high = new long[2 * half];
        lost = new long[2 * half];
        edge = new long[2 * half];
        for (int i = 0; i < n; i++) leaf(half + i, p[i], c[i]);
        for (int i = half - 1; i > 0; i--) join(i);
        long[] answers = new long[changes.length];
        for (int k = 0; k < changes.length; k++) {
            int i = half + (int) changes[k][0] - 1;
            leaf(i, changes[k][1], changes[k][2]);
            for (i /= 2; i > 0; i /= 2) join(i);
            answers[k] = lost[1];  // viz: root
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] p = new long[n], c = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        long[][] changes = new long[q][3];
        for (long[] change : changes)
            for (int j = 0; j < 3; j++) change[j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : leftUndressed(n, p, c, changes)) out.append(v).append('\n');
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
