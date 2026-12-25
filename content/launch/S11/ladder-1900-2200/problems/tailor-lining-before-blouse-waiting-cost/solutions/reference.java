import java.io.*;
import java.util.*;

public class Main {
    static int findHead(int[] head, int x) {
        while (head[x] != x) {
            head[x] = head[head[x]];
            x = head[x];
        }
        return x;
    }
    static long minWaiting(int n, int[] t, int[] w, int[] p) {
        long[] T = new long[n + 1], W = new long[n + 1];
        int[] head = new int[n + 1];
        PriorityQueue<double[]> heap = new PriorityQueue<>((x, y) -> Double.compare(y[0], x[0]));
        long loss = 0;
        for (int i = 1; i <= n; i++) {
            head[i] = i;
            T[i] = t[i - 1];
            W[i] = w[i - 1];
            loss += T[i] * W[i];
            heap.add(new double[] {(double) W[i] / T[i], i, T[i]});
        }
        while (!heap.isEmpty()) {
            double[] top = heap.poll();
            int v = (int) top[1];
            if (findHead(head, v) != v || T[v] != (long) top[2]) continue;
            int u = findHead(head, p[v - 1]);
            loss += T[u] * W[v];  // viz: glue
            head[v] = u;
            T[u] += T[v];
            W[u] += W[v];
            if (u > 0) heap.add(new double[] {(double) W[u] / T[u], u, T[u]});
        }
        return loss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], w = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(minWaiting(n, t, w, p));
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
