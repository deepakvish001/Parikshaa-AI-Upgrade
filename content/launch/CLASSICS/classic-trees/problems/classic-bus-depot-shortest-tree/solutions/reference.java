import java.io.*;
import java.util.*;

public class Main {
    // edges[i] holds the two stops of road i. Return the best stops in increasing order.
    static java.util.List<Integer> bestDepots(int n, int[][] edges) {
        java.util.List<java.util.List<Integer>> near = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new java.util.ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] degree = new int[n + 1];
        java.util.List<Integer> layer = new java.util.ArrayList<>();
        for (int v = 1; v <= n; v++) {
            degree[v] = near.get(v).size();
            if (degree[v] <= 1) layer.add(v);
        }
        int remain = n;
        while (remain > 2) {
            remain -= layer.size();
            java.util.List<Integer> following = new java.util.ArrayList<>();
            for (int v : layer) {
                for (int u : near.get(v)) {
                    degree[u]--;  // viz: peel
                    if (degree[u] == 1) following.add(u);
                }
            }
            layer = following;
        }
        java.util.Collections.sort(layer);
        return layer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : bestDepots(n, edges)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
