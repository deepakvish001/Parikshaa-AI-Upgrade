import java.io.*;
import java.util.*;

public class Main {
    static long[] best, lazy;
    static int size;

    static void addFrom(int t, int c) {
        int node = size + t - 1;
        best[node] += c;
        lazy[node] += c;
        while (node > 1) {
            if ((node & 1) == 0) {
                best[node + 1] += c;
                lazy[node + 1] += c;
            }
            node >>= 1;
            best[node] = Math.max(best[2 * node], best[2 * node + 1]) + lazy[node];
        }
    }

    // changes[x] holds {t, k, c}. Return one number for each change.
    static long[] emptySeats(int n, int m, int[] a, int[] b, int[][] changes) {
        int[] atLeast = new int[n + 2], members = new int[m + 2];
        for (int x : b) atLeast[x]++;
        for (int v = n; v >= 0; v--) atLeast[v] += atLeast[v + 1];
        for (int x : a) members[x]++;
        for (int v = m; v >= 0; v--) members[v] += members[v + 1];
        size = 1;
        while (size < m) size *= 2;
        best = new long[2 * size];
        lazy = new long[2 * size];
        Arrays.fill(best, -1000000000000000000L);
        int[] order = b.clone();
        Arrays.sort(order);
        long shortfall = 0;
        for (int t = 1; t <= m; t++) {
            shortfall += order[m - t] - members[t];
            best[size + t - 1] = shortfall;  // viz: start
        }
        for (int node = size - 1; node > 0; node--) best[node] = Math.max(best[2 * node], best[2 * node + 1]);
        long[] answers = new long[changes.length];
        for (int x = 0; x < changes.length; x++) {
            int kind = changes[x][0], k = changes[x][1] - 1, c = changes[x][2];
            if (kind == 1) {
                int old = a[k];
                a[k] = old + c;
                addFrom(c > 0 ? old + 1 : old, -c);
            } else {
                int old = b[k], t;
                b[k] = old + c;
                if (c > 0) t = atLeast[old + 1]++ + 1;
                else t = atLeast[old]--;
                addFrom(t, c);
            }
            answers[x] = Math.max(0L, best[1]);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        int[][] changes = new int[q][3];
        for (int x = 0; x < q; x++)
            for (int y = 0; y < 3; y++) changes[x][y] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : emptySeats(n, m, a, b, changes)) out.append(v).append('\n');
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
