import java.io.*;
import java.util.*;

public class Main {
    // w[1..n]; ropeway i joins u[i] and v[i]. Return {earning, stalls}.
    static long[] bestStalls(int n, int[] w, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        long big = 100000;
        long[] none = new long[n + 1], alone = new long[n + 1], gain = new long[n + 1];
        Arrays.fill(gain, -1000000000000000000L);
        for (int x = 1; x <= n; x++) alone[x] = w[x] * big - 1;
        for (int at = n - 1; at >= 1; at--) {
            int c = order[at], p = parent[c];
            long paired = alone[c] + gain[c];
            none[p] += Math.max(none[c], Math.max(alone[c], paired));  // viz: skip
            gain[p] = Math.max(gain[p], alone[c] - none[c]);
            alone[p] += none[c];  // viz: open
        }
        long best = Math.max(none[1], Math.max(alone[1], alone[1] + gain[1]));
        long money = (best + big - 1) / big;
        return new long[] {money, money * big - best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n + 1], u = new int[n - 1], v = new int[n - 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        long[] answer = bestStalls(n, w, u, v);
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
