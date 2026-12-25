import java.io.*;
import java.util.*;

public class Main {
    // route i joins a[i] and b[i]. Return the smallest distance, or -1.
    static int closestCounters(int n, int[] a, int[] b, int[] counters) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int[] d = new int[n + 1], owner = new int[n + 1], queue = new int[n];
        Arrays.fill(d, -1);
        int tail = 0;
        for (int s : counters) {
            d[s] = 0;
            owner[s] = s;
            queue[tail++] = s;
        }
        for (int at = 0; at < tail; at++) {
            int u = queue[at];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (d[v] < 0) {
                    d[v] = d[u] + 1;
                    owner[v] = owner[u];  // viz: claim
                    queue[tail++] = v;
                }
            }
        }
        int best = -1;
        for (int i = 0; i < m; i++) {
            if (owner[a[i]] != 0 && owner[b[i]] != 0 && owner[a[i]] != owner[b[i]]) {
                int total = d[a[i]] + d[b[i]] + 1;
                if (best < 0 || total < best) {
                    best = total;  // viz: meet
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] counters = new int[k];
        for (int i = 0; i < k; i++) counters[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(closestCounters(n, a, b, counters));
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
