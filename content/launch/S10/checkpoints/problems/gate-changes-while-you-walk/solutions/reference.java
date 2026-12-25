import java.io.*;
import java.util.*;

public class Main {
    // Walkway i joins u[i] and v[i]. From minute start[i] the flight boards at gate[i].
    static int earliestBoarding(int n, int[] u, int[] v, int s, int E, int[] start, int[] gate) {
        int m = u.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = v[i];
            next[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            next[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
        }
        int[] dist = new int[2 * n + 2], order = new int[2 * n + 2];
        java.util.Arrays.fill(dist, -1);
        dist[2 * s] = 0;
        order[0] = 2 * s;
        int size = 1;
        for (int at = 0; at < size; at++) {
            int x = order[at] >> 1;
            int d = dist[order[at]] + 1;  // viz: pop
            for (int e = head[x]; e >= 0; e = next[e]) {
                int nxt = 2 * to[e] + (d & 1);
                if (dist[nxt] < 0) {
                    dist[nxt] = d;
                    order[size++] = nxt;
                }
            }
        }
        int k = start.length;
        for (int i = 0; i < k; i++) {
            int last = i == k - 1 ? E : Math.min(E, start[i + 1] - 1);
            int best = -1;
            for (int p = 0; p < 2; p++) {
                int d = dist[2 * gate[i] + p];
                if (d < 0) continue;
                int t = Math.max(d, start[i]);
                if (t % 2 != p) t++;
                if (t <= last && (best < 0 || t < best)) best = t;
            }
            if (best >= 0) return best;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), s = in.nextInt(), E = in.nextInt();
        int[] u = new int[m], v = new int[m], start = new int[k], gate = new int[k];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int i = 0; i < k; i++) {
            start[i] = in.nextInt();
            gate[i] = in.nextInt();
        }
        System.out.println(earliestBoarding(n, u, v, s, E, start, gate));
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
