import java.io.*;
import java.util.*;

public class Main {
    static long leastTravel(int n, int[] teams, int[][] roads) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], len = new int[2 * n];
        int edges = 0;
        for (int[] r : roads)
            for (int k = 0; k < 2; k++) {
                int a = r[k], b = r[1 - k];
                to[++edges] = b;
                len[edges] = r[2];
                next[edges] = head[a];
                head[a] = edges;
            }
        int[] parent = new int[n + 1], up = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    up[to[e]] = len[e];
                    order[size++] = to[e];
                }
        }
        long[] side = new long[n + 1];
        long every = 0, total = 0, largest = 0;
        for (int i = 0; i < n; i++) {
            side[i + 1] = teams[i];
            every += teams[i];
        }
        for (int i = n - 1; i > 0; i--) {
            int x = order[i];
            long cost = up[x] * Math.min(side[x], every - side[x]);
            total += cost;
            largest = Math.max(largest, cost);
            side[parent[x]] += side[x];  // viz: road
        }
        return total - largest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] teams = new int[n];
        for (int i = 0; i < n; i++) teams[i] = in.nextInt();
        int[][] roads = new int[n - 1][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(leastTravel(n, teams, roads));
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
