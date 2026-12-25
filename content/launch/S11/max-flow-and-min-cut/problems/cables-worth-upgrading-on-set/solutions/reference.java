import java.io.*;
import java.util.*;

public class Main {
    static class Net {
        int[] head, nx, to, level;
        long[] cap;
        int m = 0;

        Net(int n, int edges) {
            head = new int[n];
            java.util.Arrays.fill(head, -1);
            level = new int[n];
            nx = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void arc(int u, int v, long c) {
            nx[m] = head[u];
            head[u] = m;
            to[m] = v;
            cap[m++] = c;
        }

        int add(int u, int v, long c, long back) {
            arc(u, v, c);
            arc(v, u, back);
            return m - 2;
        }

        long flow(int s, int t) {
            long total = 0;
            int n = head.length;
            int[] q = new int[n], path = new int[n], it = new int[n];
            while (true) {
                java.util.Arrays.fill(level, -1);
                level[s] = 0;
                q[0] = s;
                for (int h = 0, size = 1; h < size; h++)
                    for (int e = head[q[h]]; e >= 0; e = nx[e])
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[q[h]] + 1;
                            q[size++] = to[e];
                        }
                if (level[t] < 0) return total;
                System.arraycopy(head, 0, it, 0, n);
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long f = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) f = Math.min(f, cap[path[i]]);
                        for (int i = 0; i < len; i++) {
                            cap[path[i]] -= f;
                            cap[path[i] ^ 1] += f;
                        }
                        total += f;
                        len = 0;
                        u = s;
                        continue;
                    }
                    int e = it[u];
                    while (e >= 0 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nx[e];
                    it[u] = e;
                    if (e >= 0) {
                        path[len++] = e;
                        u = to[e];
                    } else if (u == s) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                        it[u] = nx[it[u]];
                    }
                }
            }
        }
    }

    // cables[i] = {u, v, c}. Return the 1-based numbers, in increasing order.
    static java.util.List<Integer> usefulCables(int n, int[][] cables) {
        Net net = new Net(n + 1, cables.length);
        for (int[] c : cables) net.add(c[0], c[1], c[2], 0);
        net.flow(1, n);
        boolean[] reaches = new boolean[n + 1];
        reaches[n] = true;
        int[] q = new int[n + 1];
        q[0] = n;
        for (int h = 0, size = 1; h < size; h++)
            for (int e = net.head[q[h]]; e >= 0; e = net.nx[e])
                if (net.cap[e ^ 1] > 0 && !reaches[net.to[e]]) {
                    reaches[net.to[e]] = true;
                    q[size++] = net.to[e];
                }
        java.util.List<Integer> answer = new java.util.ArrayList<>();
        for (int i = 0; i < cables.length; i++) {
            if (net.level[cables[i][0]] >= 0 && reaches[cables[i][1]]) answer.add(i + 1);  // viz: check
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] cables = new int[m][3];
        for (int[] c : cables)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        java.util.List<Integer> answer = usefulCables(n, cables);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answer.size(); i++) out.append(i > 0 ? " " : "").append(answer.get(i));
        System.out.println(answer.size());
        System.out.println(out);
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
