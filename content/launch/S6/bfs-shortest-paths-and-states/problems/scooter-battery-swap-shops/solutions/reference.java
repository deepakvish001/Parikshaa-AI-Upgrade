import java.io.*;
import java.util.*;

public class Main {
    // lane i joins x[i] and y[i]. Return the fewest minutes with a battery of b units, or -1.
    static int fewestMinutes(int n, int[] x, int[] y, int[] shops, int b) {
        int m = x.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = y[i]; next[2 * i] = head[x[i]]; head[x[i]] = 2 * i;
            to[2 * i + 1] = x[i]; next[2 * i + 1] = head[y[i]]; head[y[i]] = 2 * i + 1;
        }
        boolean[] shop = new boolean[n + 1];
        for (int s : shops) shop[s] = true;
        int w = b + 1;
        int[] d = new int[(n + 1) * w], queue = new int[(n + 1) * w];
        Arrays.fill(d, -1);
        int start = w + b;
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int state = queue[at], u = state / w, units = state % w;
            if (u == n) return d[state];
            if (units > 0)
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int nxt = to[e] * w + units - 1;
                    if (d[nxt] < 0) {
                        d[nxt] = d[state] + 1;  // viz: go
                        queue[tail++] = nxt;
                    }
                }
            if (shop[u] && d[u * w + b] < 0) {
                d[u * w + b] = d[state] + 1;
                queue[tail++] = u * w + b;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), b = in.nextInt();
        int[] shops = new int[k];
        for (int i = 0; i < k; i++) shops[i] = in.nextInt();
        int[] x = new int[m], y = new int[m];
        for (int i = 0; i < m; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(fewestMinutes(n, x, y, shops, b));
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
