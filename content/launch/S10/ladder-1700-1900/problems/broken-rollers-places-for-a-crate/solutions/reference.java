import java.io.*;
import java.util.*;

public class Main {
    static int n, runs, rollers;
    static int[] parent, length, howMany, total;

    static int find(int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    static void note(int len, int sign) {
        runs += sign;
        rollers += sign * len;
        for (int i = len; i <= n; i += i & -i) {
            howMany[i] += sign;
            total[i] += sign * len;
        }
    }

    static void join(int v) {
        parent[v] = v;
        length[v] = 1;
        for (int side = v - 1; side <= v + 1; side += 2) {
            if (side < 1 || side > n || parent[side] == 0) continue;
            int other = find(side);
            note(length[other], -1);
            parent[other] = v;
            length[v] += length[other];
        }
        note(length[v], 1);
    }

    static int[] countPlaces(int size, int[] breaks, int[][] asks) {
        n = size;
        parent = new int[n + 2];
        length = new int[n + 2];
        howMany = new int[n + 1];
        total = new int[n + 1];
        boolean[] broken = new boolean[n + 1];
        for (int b : breaks) broken[b] = true;
        for (int v = 1; v <= n; v++)
            if (!broken[v]) join(v);
        int m = breaks.length, q = asks.length, now = m;
        int[] head = new int[m + 1];
        int[] next = new int[q];
        Arrays.fill(head, -1);
        for (int i = 0; i < q; i++) {
            next[i] = head[asks[i][0]];
            head[asks[i][0]] = i;
        }
        int[] answers = new int[q];
        for (int t = m; t >= 0; t--) {
            for (int i = head[t]; i >= 0; i = next[i]) {
                while (now > t) {
                    join(breaks[--now]);  // viz: repair
                }
                int need = asks[i][1], shortRuns = 0, shortTotal = 0;
                for (int j = need - 1; j > 0; j -= j & -j) {
                    shortRuns += howMany[j];
                    shortTotal += total[j];
                }
                answers[i] = rollers - shortTotal - (need - 1) * (runs - shortRuns);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] breaks = new int[m];
        for (int i = 0; i < m; i++) breaks[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int[] a : asks) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : countPlaces(size, breaks, asks)) out.append(x).append('\n');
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
