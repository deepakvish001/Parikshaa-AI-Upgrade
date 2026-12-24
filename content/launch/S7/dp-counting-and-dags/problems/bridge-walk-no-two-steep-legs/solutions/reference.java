import java.io.*;
import java.util.*;

public class Main {
    // leg i goes a[i] to b[i]; no two steep legs in a row. Return {shortest length, routes mod 1000000007} or {-1, 0}.
    static long[] shortestWalk(int n, int[] a, int[] b, int[] len, int[] steep) {
        long mod = 1000000007, far = Long.MAX_VALUE / 2;
        int m = a.length;
        int[] head = new int[n + 1];
        int[] next = new int[m];
        int[] waiting = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            waiting[b[i]]++;
        }
        long[][] dist = new long[2][n + 1];
        long[][] ways = new long[2][n + 1];
        Arrays.fill(dist[0], far);
        Arrays.fill(dist[1], far);
        dist[0][1] = 0;
        ways[0][1] = 1;
        int[] order = new int[n];
        int size = 0;
        for (int u = 1; u <= n; u++)
            if (waiting[u] == 0) order[size++] = u;
        for (int at = 0; at < size; at++) {
            int u = order[at];
            for (int i = head[u]; i >= 0; i = next[i]) {
                int v = b[i], h = steep[i];
                for (int last = 0; last < 2; last++) {
                    if (ways[last][u] == 0 || (last == 1 && h == 1)) continue;
                    long total = dist[last][u] + len[i];
                    if (total < dist[h][v]) {
                        dist[h][v] = total;
                        ways[h][v] = ways[last][u];
                    } else if (total == dist[h][v]) {
                        ways[h][v] = (ways[h][v] + ways[last][u]) % mod;
                    }
                }
                if (--waiting[v] == 0) order[size++] = v;  // viz: leg
            }
        }
        long best = Math.min(dist[0][n], dist[1][n]);
        if (best == far) return new long[] {-1, 0};
        long count = 0;
        for (int t = 0; t < 2; t++)
            if (dist[t][n] == best) count = (count + ways[t][n]) % mod;
        return new long[] {best, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        int[] len = new int[m];
        int[] steep = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            len[i] = in.nextInt();
            steep[i] = in.nextInt();
        }
        long[] answer = shortestWalk(n, a, b, len, steep);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
