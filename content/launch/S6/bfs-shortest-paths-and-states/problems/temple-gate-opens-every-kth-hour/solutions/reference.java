import java.io.*;
import java.util.*;

public class Main {
    // route i joins a[i] and b[i]. Return the earliest good hour on island n, or -1.
    static int earliestHour(int n, int[] a, int[] b, int k) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int[] d = new int[(n + 1) * k], queue = new int[(n + 1) * k];
        Arrays.fill(d, -1);
        d[k] = 0;
        queue[0] = k;
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int state = queue[at], u = state / k, nr = (state % k + 1) % k;
            for (int e = head[u]; e >= 0; e = next[e]) {
                int nxt = to[e] * k + nr;
                if (d[nxt] < 0) {
                    d[nxt] = d[state] + 1;  // viz: hop
                    queue[tail++] = nxt;
                }
            }
        }
        return d[n * k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(earliestHour(n, a, b, k));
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
