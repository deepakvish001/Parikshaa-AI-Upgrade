import java.io.*;
import java.util.*;

public class Main {
    // door i joins a[i] and b[i]; kind[i] is the art of room i (0 = none). Return the fewest doors, or -1.
    static int fewestDoors(int n, int[] a, int[] b, int[] kind, int k) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int[] bit = new int[n + 1];
        for (int i = 1; i <= n; i++)
            if (kind[i] > 0) bit[i] = 1 << (kind[i] - 1);
        int[] d = new int[(n + 1) * 256], queue = new int[(n + 1) * 256];
        Arrays.fill(d, -1);
        int start = 256 + bit[1];
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int state = queue[at], u = state / 256, seen = state % 256;
            if (u == n && Integer.bitCount(seen) >= k) return d[state];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e], nxt = v * 256 + (seen | bit[v]);
                if (d[nxt] < 0) {
                    d[nxt] = d[state] + 1;  // viz: door
                    queue[tail++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] kind = new int[n + 1];
        for (int i = 1; i <= n; i++) kind[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(fewestDoors(n, a, b, kind, k));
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
