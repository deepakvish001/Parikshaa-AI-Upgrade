import java.io.*;
import java.util.*;

public class Main {
    // people[1..n]; road i joins u[i] and v[i], len[i] km. Return {village, cost}.
    static long[] meetingVillage(int n, int k, int[] people, int[] u, int[] v, int[] len) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], w = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            w[edges] = len[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            w[edges] = len[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], up = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    up[to[e]] = w[e];
                    order[size++] = to[e];
                }
        }
        long[] below = new long[n + 1], cost = new long[n + 1];
        for (int i = 1; i <= n; i++) below[i] = people[i];
        for (int at = n - 1; at >= 1; at--) {
            int x = order[at];
            below[parent[x]] += below[x];
            cost[1] += up[x] * ((below[x] + k - 1) / k);  // viz: gather
        }
        long total = below[1];
        int best = 1;
        for (int at = 1; at < n; at++) {
            int x = order[at];
            cost[x] = cost[parent[x]] + up[x] * ((total - below[x] + k - 1) / k - (below[x] + k - 1) / k);  // viz: move
            if (cost[x] < cost[best] || (cost[x] == cost[best] && x < best)) best = x;
        }
        return new long[] {best, cost[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] people = new int[n + 1], u = new int[n - 1], v = new int[n - 1], len = new int[n - 1];
        for (int i = 1; i <= n; i++) people[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            len[i] = in.nextInt();
        }
        long[] answer = meetingVillage(n, k, people, u, v, len);
        System.out.println(answer[0] + " " + answer[1]);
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
