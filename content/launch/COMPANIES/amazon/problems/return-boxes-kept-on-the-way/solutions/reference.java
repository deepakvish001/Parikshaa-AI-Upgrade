import java.io.*;
import java.util.*;

public class Main {
    // Arrays are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
    // Returns {total van distance, boxes left outside depot 1}.
    static long[] moveReturns(int n, long k, int[] parent, int[] dist, long[] have, long[] room) {
        int[] head = new int[n + 1];
        int[] next = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            next[i] = head[parent[i]];
            head[parent[i]] = i;
        }
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int at = 0; at < size; at++)
            for (int c = head[order[at]]; c != 0; c = next[c]) order[size++] = c;
        long[] got = new long[n + 1];
        long cost = 0, left = 0;
        for (int at = n - 1; at >= 0; at--) {
            int u = order[at];
            long up = Math.max(0L, have[u] + got[u] - room[u]); // viz: send
            if (u == 1) {
                left = up;
            } else {
                cost += (up + k - 1) / k * dist[u];
                got[parent[u]] += up;
            }
        }
        return new long[] {cost, left};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] parent = new int[n + 1], dist = new int[n + 1];
        long[] have = new long[n + 1], room = new long[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) dist[i] = in.nextInt();
        for (int i = 1; i <= n; i++) have[i] = in.nextLong();
        for (int i = 1; i <= n; i++) room[i] = in.nextLong();
        long[] res = moveReturns(n, k, parent, dist, have, room);
        System.out.println(res[0] + " " + res[1]);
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
