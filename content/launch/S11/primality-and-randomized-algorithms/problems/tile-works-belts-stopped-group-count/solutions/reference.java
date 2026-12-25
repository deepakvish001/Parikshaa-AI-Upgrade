import java.io.*;
import java.util.*;

public class Main {
    static int[] countGroups(int n, int[][] belts, int[][] queries) {
        int m = belts.length;
        int[] head = new int[n + 1], link = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = belts[i][0], v = belts[i][1];
            to[2 * i] = v;
            link[2 * i] = head[u];
            head[u] = 2 * i;
            to[2 * i + 1] = u;
            link[2 * i + 1] = head[v];
            head[v] = 2 * i + 1;
        }
        int[] above = new int[n + 1], order = new int[n];
        boolean[] seen = new boolean[n + 1], inTree = new boolean[m];
        order[0] = 1;
        seen[1] = true;
        int have = 1;
        for (int at = 0; at < have; at++) {
            for (int e = head[order[at]]; e >= 0; e = link[e]) {
                int v = to[e];
                if (seen[v]) continue;
                seen[v] = true;
                above[v] = e / 2;
                inTree[e / 2] = true;
                order[have++] = v;
            }
        }
        SplittableRandom rng = new SplittableRandom();
        long[] label = new long[m], here = new long[n + 1];
        for (int i = 0; i < m; i++) {
            if (inTree[i]) continue;
            label[i] = rng.nextLong() >>> 2;
            here[belts[i][0]] ^= label[i];
            here[belts[i][1]] ^= label[i];
        }
        for (int at = have - 1; at > 0; at--) {
            int u = order[at], i = above[u];
            label[i] = here[u];
            here[belts[i][0] + belts[i][1] - u] ^= here[u];
        }
        int[] answers = new int[queries.length];
        long[] basis = new long[64];
        for (int d = 0; d < queries.length; d++) {
            int rank = 0;
            for (int belt : queries[d]) {
                long value = label[belt - 1];
                for (int b = 0; b < rank; b++) value = Math.min(value, value ^ basis[b]);
                if (value != 0) basis[rank++] = value;
            }
            answers[d] = 1 + queries[d].length - rank;  // viz: day
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] belts = new int[m][2];
        for (int[] b : belts) {
            b[0] = in.nextInt();
            b[1] = in.nextInt();
        }
        int[][] queries = new int[q][];
        for (int d = 0; d < q; d++) {
            queries[d] = new int[in.nextInt()];
            for (int i = 0; i < queries[d].length; i++) queries[d][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : countGroups(n, belts, queries)) out.append(a).append('\n');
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
