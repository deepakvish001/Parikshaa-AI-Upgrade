import java.io.*;
import java.util.*;

public class Main {
    // d[i] is the chart time of stand i+1; line i joins u[i] and v[i]. Return n minutes.
    static int[] spreadTimes(int[] d, int[] u, int[] v) {
        int n = d.length;
        int[] head = new int[n], next = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < u.length; i++) {
            int a = u[i] - 1, b = v[i] - 1;
            to[edges] = b;
            next[edges] = head[a];
            head[a] = edges++;
            to[edges] = a;
            next[edges] = head[b];
            head[b] = edges++;
        }
        int[] order = new int[n], up = new int[n], down = new int[n], above = new int[n], out = new int[n];
        up[0] = -1;
        int size = 1;
        for (int at = 0; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != up[x]) {
                    up[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        long[] keys = new long[n];
        for (int at = n - 1; at >= 0; at--) {
            int x = order[at], count = 0;
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != up[x]) keys[count++] = down[to[e]];
            Arrays.sort(keys, 0, count);
            for (int i = 1; i <= count; i++) down[x] = Math.max(down[x], d[x] + (int) keys[count - i] + i);
        }
        int[] before = new int[n + 1], after = new int[n + 2];
        for (int x : order) {
            int deg = 0;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                keys[deg++] = (long) (y == up[x] ? above[x] : down[y]) * 100000 + y;
            }
            Arrays.sort(keys, 0, deg);
            for (int i = 1; i <= deg; i++) before[i] = Math.max(before[i - 1], (int) (keys[deg - i] / 100000) + i);
            after[deg + 1] = 0;
            for (int i = deg; i >= 1; i--) after[i] = Math.max(after[i + 1], (int) (keys[deg - i] / 100000) + i);
            if (deg > 0) out[x] = d[x] + before[deg];  // viz: stand
            for (int i = 1; i <= deg; i++) {
                int y = (int) (keys[deg - i] % 100000);
                if (y != up[x] && deg > 1) above[y] = d[x] + Math.max(before[i - 1], after[i + 1] - 1);  // viz: down
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] out = spreadTimes(d, u, v);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < n; i++) text.append(out[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(text);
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
