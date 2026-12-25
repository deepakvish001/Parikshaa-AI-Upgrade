import java.io.*;
import java.util.*;

public class Main {
    static long[] total, first, second;
    static int[] who;

    static long through(long waiting, long deeper, long cap) {
        if (waiting > cap) return waiting - cap;
        return Math.min(deeper, cap - waiting);
    }

    static void offer(int v, int child, long gain) {
        if (gain > first[v]) {
            second[v] = first[v];
            first[v] = gain;
            who[v] = child;
        } else if (gain > second[v]) {
            second[v] = gain;
        }
    }

    static long[] bestArrivals(int[] a, int[][] lanes) {
        int n = a.length;
        int[] head = new int[n], link = new int[2 * n], to = new int[2 * n], cost = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int[] lane : lanes)
            for (int side = 0; side < 2; side++) {
                int from = lane[side] - 1;
                to[edges] = lane[1 - side] - 1;
                cost[edges] = lane[2];
                link[edges] = head[from];
                head[from] = edges++;
            }
        int[] parent = new int[n], room = new int[n], order = new int[n];
        parent[0] = -1;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int v = order[k];
            for (int e = head[v]; e >= 0; e = link[e])
                if (to[e] != parent[v]) {
                    parent[to[e]] = v;
                    room[to[e]] = cost[e];
                    order[size++] = to[e];
                }
        }
        total = new long[n];
        first = new long[n];
        second = new long[n];
        who = new int[n];
        Arrays.fill(who, -1);
        for (int v = 0; v < n; v++) total[v] = a[v];
        for (int k = n - 1; k > 0; k--) {
            int v = order[k], p = parent[v];
            total[p] += Math.min(total[v], room[v]);
            offer(p, v, through(total[v], first[v], room[v]));  // viz: up
        }
        for (int k = 1; k < n; k++) {
            int v = order[k], p = parent[v];
            long cap = room[v];
            long behind = total[p] - Math.min(total[v], cap);
            long other = who[p] == v ? second[p] : first[p];
            total[v] += Math.min(behind, cap);
            offer(v, p, through(behind, other, cap));  // viz: down
        }
        for (int v = 0; v < n; v++) total[v] += first[v];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] lanes = new int[n - 1][3];
        for (int i = 0; i + 1 < n; i++)
            for (int j = 0; j < 3; j++) lanes[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : bestArrivals(a, lanes)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
