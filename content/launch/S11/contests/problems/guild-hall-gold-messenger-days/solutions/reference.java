import java.io.*;
import java.util.*;

public class Main {
    static java.util.ArrayList<int[]>[] tree;
    static int[] up, members, credit, joined;
    static int top;

    static void put(int node, int lo, int hi, int l, int r, int[] lane) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            if (tree[node] == null) tree[node] = new java.util.ArrayList<>();
            tree[node].add(lane);
            return;
        }
        int mid = (lo + hi) / 2;
        put(2 * node, lo, mid, l, r, lane);
        put(2 * node + 1, mid + 1, hi, l, r, lane);
    }

    static int root(int x) {
        while (up[x] != x) x = up[x];
        return x;
    }

    static void walk(int node, int lo, int hi) {
        int mark = top;
        if (tree[node] != null) {
            for (int[] lane : tree[node]) {
                int a = root(lane[0]), b = root(lane[1]);
                if (a == b) continue;
                if (members[a] < members[b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                credit[b] -= credit[a];
                up[b] = a;
                members[a] += members[b];
                joined[top++] = b;
            }
        }
        if (lo == hi) {
            credit[root(1)]++;  // viz: day
        } else {
            int mid = (lo + hi) / 2;
            walk(2 * node, lo, mid);
            walk(2 * node + 1, mid + 1, hi);
        }
        while (top > mark) {
            int b = joined[--top];
            int a = up[b];
            credit[b] += credit[a];
            members[a] -= members[b];
            up[b] = b;
        }
    }

    // lanes[i] = {u, v, l, r}. Return the answers of workshops 1..n.
    @SuppressWarnings("unchecked")
    static int[] reachDays(int n, int days, int[][] lanes) {
        tree = new java.util.ArrayList[4 * days];
        for (int[] lane : lanes) put(1, 1, days, lane[2], lane[3], lane);
        up = new int[n + 1];
        members = new int[n + 1];
        credit = new int[n + 1];
        joined = new int[n + 1];
        top = 0;
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            members[i] = 1;
        }
        walk(1, 1, days);
        return java.util.Arrays.copyOfRange(credit, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int days = in.nextInt();
        int[][] lanes = new int[m][4];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 4; k++) lanes[i][k] = in.nextInt();
        int[] answer = reachDays(n, days, lanes);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
