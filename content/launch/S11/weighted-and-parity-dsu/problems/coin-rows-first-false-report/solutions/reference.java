import java.io.*;
import java.util.*;

public class Main {
    static int[][] parent, members;
    static long[][] shift;
    static long total;
    static int find(int k, int x) {
        total = 0;
        while (parent[k][x] != x) {
            total += shift[k][x];
            x = parent[k][x];
        }
        return x;
    }
    // block b of length 2^k is d heavier than block a, place by place
    static boolean merge(int k, int a, int b, long d) {
        int u = find(k, a);
        long pa = total;
        int v = find(k, b);
        long pb = total;
        if (u == v) return pb - pa == d;
        long w = pa + d - pb;
        if (members[k][u] < members[k][v]) {
            int s = u; u = v; v = s;
            w = -w;
        }
        parent[k][v] = u;
        shift[k][v] = w;
        members[k][u] += members[k][v];
        if (k == 0) return true;
        int half = 1 << (k - 1);
        return merge(k - 1, a, b, d) && merge(k - 1, a + half, b + half, d);
    }

    // lines holds {kind, a, b, len, d}; len and d are 0 for a question. Return the output lines joined by '\n'.
    static String blockReports(int n, int[][] lines) {
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        parent = new int[levels][n + 1];
        members = new int[levels][n + 1];
        shift = new long[levels][n + 1];
        for (int k = 0; k < levels; k++)
            for (int i = 0; i <= n; i++) {
                parent[k][i] = i;
                members[k][i] = 1;
            }
        StringBuilder out = new StringBuilder();
        int bad = 0;
        for (int line = 1; line <= lines.length; line++) {
            int[] row = lines[line - 1];
            if (row[0] == 1) {
                int k = 31 - Integer.numberOfLeadingZeros(row[3]), rest = row[3] - (1 << k);
                if (!(merge(k, row[1], row[2], row[4]) && merge(k, row[1] + rest, row[2] + rest, row[4]))) {  // viz: report
                    bad = line;
                    break;
                }
            } else {
                int u = find(0, row[1]);
                long pa = total;
                int v = find(0, row[2]);
                long pb = total;
                if (u == v) out.append(pb - pa);  // viz: ask
                else out.append('?');
                out.append('\n');
            }
        }
        out.append(bad);
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[q][5];
        for (int[] line : lines) {
            line[0] = in.nextInt();
            line[1] = in.nextInt();
            line[2] = in.nextInt();
            if (line[0] == 1) {
                line[3] = in.nextInt();
                line[4] = in.nextInt();
            }
        }
        System.out.println(blockReports(n, lines));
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
