import java.io.*;
import java.util.*;

public class Main {
    // Ponds are 1..n. Return {smallest, largest} for pond 1, or null when there is no way.
    static long[] pondRange(int n, long[] a, long[] low, long[] high, int[][] edges) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int u = order[k];
            for (int v : near.get(u)) {
                if (v != parent[u]) {
                    parent[v] = u;
                    order[size++] = v;
                }
            }
        }
        long[] inLeast = new long[n + 1], inMost = new long[n + 1], outLeast = new long[n + 1], outMost = new long[n + 1];
        for (int k = n - 1; k >= 0; k--) {
            int v = order[k];
            if (outLeast[v] > a[v] || inLeast[v] > high[v]) return null;  // viz: pond
            long out = Math.min(a[v], outMost[v]);
            if (v == 1) {
                long smallest = Math.max(low[v], a[v] + inLeast[v] - out);
                long largest = Math.min(high[v], a[v] + inMost[v] - outLeast[v]);
                return smallest <= largest ? new long[] {smallest, largest} : null;
            }
            long least = a[v] + inLeast[v] - out - high[v];
            long most = a[v] - outLeast[v] + Math.min(0, inMost[v] - low[v]);
            int p = parent[v];
            inLeast[p] += Math.max(0, least);
            inMost[p] += Math.max(0, most);
            outLeast[p] += Math.max(0, -most);
            outMost[p] += Math.max(0, -least);
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n + 1], low = new long[n + 1], high = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            a[i] = in.nextLong();
            low[i] = in.nextLong();
            high[i] = in.nextLong();
        }
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        long[] answer = pondRange(n, a, low, high, edges);
        System.out.println(answer == null ? "-1" : answer[0] + " " + answer[1]);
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
