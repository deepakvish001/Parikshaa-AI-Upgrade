import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, cap;
    static long[] price;
    static int edges;

    static void addEdge(int a, int b, int c, long p) {
        to[edges] = b;
        cap[edges] = c;
        price[edges] = p;
        next[edges] = head[a];
        head[a] = edges++;
        to[edges] = a;
        cap[edges] = 0;
        price[edges] = -p;
        next[edges] = head[b];
        head[b] = edges++;
    }

    // offers holds {u, v, w} with laboratories counted from 1. Return the largest profit.
    static long bestSwaps(long[] h, int[][] offers) {
        int n = h.length, nodes = 2 * n + 2;
        int source = 2 * n, sink = 2 * n + 1;  // j receives at node j and sends at node n + j
        int most = 4 * offers.length + 4 * n + 4;
        head = new int[nodes];
        Arrays.fill(head, -1);
        next = new int[most];
        to = new int[most];
        cap = new int[most];
        price = new long[most];
        edges = 0;
        int[] sent = new int[n], received = new int[n], extra = new int[n], missing = new int[n];
        long profit = 0;
        int left = 0;
        for (int[] o : offers) {
            int u = o[0] - 1, v = o[1] - 1, w = o[2];
            sent[u]++;
            received[v]++;
            if (w > 0) {  // accepted: the edge can only be undone, for w
                profit += w;
                extra[v]++;
                missing[u]++;
                left++;
                addEdge(v, n + u, 1, w);
            } else {
                addEdge(n + u, v, 1, -w);
            }
        }
        for (int j = 0; j < n; j++) {
            for (int x = 1; x <= Math.min(sent[j], received[j]); x++) addEdge(j, n + j, 1, h[j] * (2 * x - 1));
            if (extra[j] > 0) addEdge(source, j, extra[j], 0);
            if (missing[j] > 0) addEdge(n + j, sink, missing[j], 0);
        }
        long inf = (long) 1e18;
        long[] height = new long[nodes], dist = new long[nodes];
        int[] came = new int[nodes];
        boolean[] done = new boolean[nodes];
        while (left > 0) {
            Arrays.fill(dist, inf);
            Arrays.fill(done, false);
            dist[source] = 0;
            while (true) {
                int a = -1;
                for (int b = 0; b < nodes; b++) {
                    if (!done[b] && dist[b] < inf && (a < 0 || dist[b] < dist[a])) a = b;
                }
                if (a < 0) break;
                done[a] = true;
                for (int e = head[a]; e >= 0; e = next[e]) {
                    if (cap[e] == 0) continue;
                    int b = to[e];
                    long nd = dist[a] + price[e] + height[a] - height[b];
                    if (nd < dist[b]) {
                        dist[b] = nd;
                        came[b] = e;
                    }
                }
            }
            for (int a = 0; a < nodes; a++) if (dist[a] < inf) height[a] += dist[a];
            for (int a = sink; a != source; a = to[came[a] ^ 1]) {
                cap[came[a]]--;
                cap[came[a] ^ 1]++;
            }
            left--;
            profit -= height[sink];  // viz: repair
        }
        return profit;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] h = new long[n];
        for (int j = 0; j < n; j++) h[j] = in.nextLong();
        int[][] offers = new int[m][3];
        for (int[] o : offers) for (int k = 0; k < 3; k++) o[k] = in.nextInt();
        System.out.println(bestSwaps(h, offers));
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
