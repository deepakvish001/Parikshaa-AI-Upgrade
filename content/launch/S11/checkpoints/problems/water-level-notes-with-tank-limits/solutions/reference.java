import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static long[] diff;

    static int find(int v) {
        if (parent[v] == v) return v;
        int r = find(parent[v]);
        if (parent[v] != r) diff[v] += diff[parent[v]];
        parent[v] = r;
        return r;
    }

    static long[] checkNotes(int[] h, int[][] notes) {
        int n = h.length;
        parent = new int[n + 1];
        diff = new long[n + 1];
        long[] low = new long[n + 1];
        long[] high = new long[n + 1];
        int[] sz = new int[n + 1];
        for (int v = 0; v <= n; v++) {
            parent[v] = v;
            sz[v] = 1;
        }
        for (int v = 1; v <= n; v++) high[v] = h[v - 1];
        long[] result = new long[notes.length];
        for (int i = 0; i < notes.length; i++) {
            int x = notes[i][0], y = notes[i][1];
            long d = notes[i][2];
            int a = find(x), b = find(y);
            long px = diff[x], py = diff[y], answer = 0;
            if (a == b) {
                if (py - px == d) answer = high[a] - low[a] + 1;
            } else {
                long shift = px + d - py;
                if (sz[a] < sz[b]) {
                    int t = a;
                    a = b;
                    b = t;
                    shift = -shift;
                }
                long lo = Math.max(low[a], low[b] - shift);
                long hi = Math.min(high[a], high[b] - shift);
                if (lo <= hi) {
                    parent[b] = a;
                    diff[b] = shift;
                    sz[a] += sz[b];
                    low[a] = lo;
                    high[a] = hi;
                    answer = hi - lo + 1;
                }
            }
            result[i] = answer;  // viz: note
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] notes = new int[q][3];
        for (int i = 0; i < q; i++) for (int k = 0; k < 3; k++) notes[i][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : checkNotes(h, notes)) out.append(v).append('\n');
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
