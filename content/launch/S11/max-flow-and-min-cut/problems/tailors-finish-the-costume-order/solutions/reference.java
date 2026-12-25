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

    // Return the earliest minute by which all pieces can be finished, or -1.
    static long earliestMinute(int[] need, int[] ready, int[] per, String[] can) {
        int k = need.length, w = ready.length;
        long total = 0;
        for (int x : need) total += x;
        for (int j = 0; j < k; j++) {
            boolean any = false;
            for (String row : can) any |= row.charAt(j) == '1';
            if (!any) return -1;
        }
        long lo = 0, hi = 0;
        for (int i = 0; i < w; i++) hi = Math.max(hi, ready[i] + per[i] * total);
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (enough(mid, total, need, ready, per, can)) hi = mid;  // viz: try
            else lo = mid + 1;
        }
        return lo;
    }

    static boolean enough(long minute, long total, int[] need, int[] ready, int[] per, String[] can) {
        int k = need.length, w = ready.length, sink = w + k + 1;
        Net net = new Net(w + k + 2, w * k + w + k);
        for (int i = 0; i < w; i++) {
            long pieces = minute > ready[i] ? (minute - ready[i]) / per[i] : 0;
            net.add(0, 1 + i, Math.min(pieces, total), 0);
            for (int j = 0; j < k; j++)
                if (can[i].charAt(j) == '1') net.add(1 + i, 1 + w + j, total, 0);
        }
        for (int j = 0; j < k; j++) net.add(1 + w + j, sink, need[j], 0);
        return net.flow(0, sink) == total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), w = in.nextInt();
        int[] need = new int[k], ready = new int[w], per = new int[w];
        String[] can = new String[w];
        for (int j = 0; j < k; j++) need[j] = in.nextInt();
        for (int i = 0; i < w; i++) {
            ready[i] = in.nextInt();
            per[i] = in.nextInt();
            can[i] = in.next();
        }
        System.out.println(earliestMinute(need, ready, per, can));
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
