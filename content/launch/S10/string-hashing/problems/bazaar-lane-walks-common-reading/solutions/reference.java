import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 2147483647L;
    static int[] parent, depth, head, start, order;
    static long[] up, down, power, ipower;

    static int lift(int v, int d) {
        while (depth[head[v]] > d) v = parent[head[v]];
        return order[start[head[v]] + d - depth[head[v]]];
    }

    static long upPart(int a, int w) {
        return (up[a] - up[parent[w]] + MOD) % MOD * ipower[depth[w]] % MOD;
    }

    static long[] split(int a, int b) {
        int x = a, y = b;
        while (head[x] != head[y]) {
            if (depth[head[x]] > depth[head[y]]) x = parent[head[x]];
            else y = parent[head[y]];
        }
        int top = depth[x] < depth[y] ? x : y;
        int first = depth[a] - depth[top] + 1;
        return new long[] {a, b, top, first, first + depth[b] - depth[top], upPart(a, top)};
    }

    static long prefix(long[] s, int m) {
        int a = (int) s[0], b = (int) s[1], top = (int) s[2], first = (int) s[3];
        if (m <= first) return upPart(a, lift(a, depth[a] - m + 1));
        int k = m - first;
        int x = lift(b, depth[top] + k);
        long tail = (down[x] - down[top] * power[k] % MOD + MOD) % MOD;
        return (s[5] * power[k] + tail) % MOD;
    }

    // above[i] is the upper neighbour of corner i (above[1] = 0). asks holds {a, b, c, d}.
    static int[] commonReading(int n, String letters, int[] above, int[][] asks) {
        parent = above;
        long base = 1000003 + new Random().nextInt(100000000);
        long inverse = 1, rest = base, e = MOD - 2;
        for (; e > 0; e >>= 1, rest = rest * rest % MOD)
            if ((e & 1) == 1) inverse = inverse * rest % MOD;
        depth = new int[n + 1];
        head = new int[n + 1];
        start = new int[n + 1];
        order = new int[n + 1];
        up = new long[n + 1];
        down = new long[n + 1];
        power = new long[n + 1];
        ipower = new long[n + 1];
        power[0] = ipower[0] = 1;
        for (int i = 1; i <= n; i++) {
            power[i] = power[i - 1] * base % MOD;
            ipower[i] = ipower[i - 1] * inverse % MOD;
        }
        int[] size = new int[n + 1], heavy = new int[n + 1], length = new int[n + 1];
        for (int v = 1; v <= n; v++) {
            int p = parent[v], c = letters.charAt(v - 1) - 'a' + 1;
            depth[v] = p > 0 ? depth[p] + 1 : 0;
            up[v] = (up[p] + c * power[depth[v]]) % MOD;
            down[v] = (down[p] * base + c) % MOD;
            size[v] = 1;
        }
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        for (int v = 1; v <= n; v++) {
            head[v] = v > 1 && heavy[parent[v]] == v ? head[parent[v]] : v;
            length[head[v]]++;
        }
        int used = 0;
        for (int v = 1; v <= n; v++)
            if (head[v] == v) {
                start[v] = used;
                used += length[v];
            }
        for (int v = 1; v <= n; v++) order[start[head[v]] + depth[v] - depth[head[v]]] = v;
        int[] answers = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            long[] one = split(asks[i][0], asks[i][1]), two = split(asks[i][2], asks[i][3]);
            int low = 0, high = (int) Math.min(one[4], two[4]);
            while (low < high) {
                int mid = (low + high + 1) / 2;
                if (prefix(one, mid) == prefix(two, mid)) low = mid;  // viz: probe
                else high = mid - 1;
            }
            answers[i] = low;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String letters = in.next();
        int[] above = new int[n + 1];
        for (int i = 2; i <= n; i++) above[i] = in.nextInt();
        int[][] asks = new int[q][4];
        for (int[] a : asks)
            for (int j = 0; j < 4; j++) a[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : commonReading(n, letters, above, asks)) out.append(x).append('\n');
        System.out.print(out);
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
