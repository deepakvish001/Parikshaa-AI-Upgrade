import java.io.*;
import java.util.*;

public class Main {
    // road i + 1 joins u[i] and v[i]; kind[j - 1] is junction j. Return {road, pairs}.
    static long[] worstRoad(int n, String kind, int[] u, int[] v) {
        int m = u.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        int used = 0;
        for (int i = 0; i < m; i++) {
            to[used] = v[i];
            nxt[used] = head[u[i]];
            head[u[i]] = used++;
            to[used] = u[i];
            nxt[used] = head[v[i]];
            head[v[i]] = used++;
        }
        long allK = 0, allS = 0;
        int[] order = new int[n + 1], low = new int[n + 1], ks = new int[n + 1], ss = new int[n + 1];
        int[] came = new int[n + 1], par = new int[n + 1], stack = new int[n + 1];
        for (int j = 1; j <= n; j++) {
            ks[j] = kind.charAt(j - 1) == 'K' ? 1 : 0;
            ss[j] = kind.charAt(j - 1) == 'S' ? 1 : 0;
            allK += ks[j];
            allS += ss[j];
        }
        int clock = 1, road = 0, size = 1;
        long best = 0;
        order[1] = low[1] = 1;
        stack[0] = 1;
        while (size > 0) {
            int x = stack[size - 1];
            int e = head[x];
            if (e >= 0) {
                head[x] = nxt[e];
                int y = to[e], i = e / 2 + 1;
                if (i == came[x]) continue;
                if (order[y] != 0) {
                    low[x] = Math.min(low[x], order[y]);
                } else {
                    order[y] = low[y] = ++clock;
                    came[y] = i;
                    par[y] = x;
                    stack[size++] = y;
                }
                continue;
            }
            size--;
            if (size > 0) {
                int p = par[x];
                low[p] = Math.min(low[p], low[x]);
                ks[p] += ks[x];
                ss[p] += ss[x];
                long pairs = 0;
                if (low[x] > order[p]) pairs = ks[x] * (allS - ss[x]) + (allK - ks[x]) * ss[x];
                if (pairs > best || (pairs == best && pairs > 0 && came[x] < road)) {
                    best = pairs;
                    road = came[x];
                }
                long seen = best;  // viz: back
            }
        }
        return new long[] {road, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String kind = in.next();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        long[] answer = worstRoad(n, kind, u, v);
        System.out.println(answer[0] + " " + answer[1]);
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
