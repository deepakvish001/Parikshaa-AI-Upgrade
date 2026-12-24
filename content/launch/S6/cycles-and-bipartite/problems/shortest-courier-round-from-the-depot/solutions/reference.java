import java.io.*;
import java.util.*;

public class Main {
    static int shortestRound(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < m; i++) {
            to[e] = b[i];
            next[e] = head[a[i]];
            head[a[i]] = e++;
            to[e] = a[i];
            next[e] = head[b[i]];
            head[b[i]] = e++;
        }
        int[] dist = new int[n + 1], first = new int[n + 1], order = new int[n];
        Arrays.fill(dist, -1);
        dist[1] = 0;
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (dist[v] < 0) {
                    dist[v] = dist[u] + 1;
                    first[v] = u == 1 ? v : first[u];  // viz: label
                    order[size++] = v;
                }
            }
        }
        int best = -1;
        for (int i = 0; i < m; i++) {
            int u = a[i], v = b[i];
            if (u != 1 && v != 1 && first[u] != 0 && first[v] != 0 && first[u] != first[v]) {
                int length = dist[u] + dist[v] + 1;
                if (best < 0 || length < best) best = length;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(shortestRound(n, a, b));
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
