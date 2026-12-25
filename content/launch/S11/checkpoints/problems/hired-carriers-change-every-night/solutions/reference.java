import java.io.*;
import java.util.*;

public class Main {
    static final long INF = 1000000000000L;

    static class Net {
        final List<int[]>[] head;
        final int[] to;
        final long[] cap;
        final int[] level, at;
        int count = 0;

        @SuppressWarnings("unchecked")
        Net(int n, int links) {
            head = new ArrayList[n + 1];
            for (int i = 0; i <= n; i++) head[i] = new ArrayList<>();
            to = new int[2 * links];
            cap = new long[2 * links];
            level = new int[n + 1];
            at = new int[n + 1];
        }

        void add(int u, int v, long c) {
            head[u].add(new int[] {count});
            to[count] = v;
            cap[count++] = c;
            head[v].add(new int[] {count});
            to[count] = u;
            cap[count++] = 0;
        }

        boolean layers(int s, int t) {
            Arrays.fill(level, -1);
            level[s] = 0;
            int[] order = new int[level.length];
            order[0] = s;
            int size = 1;
            for (int i = 0; i < size; i++) {
                int u = order[i];
                for (int[] slot : head[u]) {
                    int e = slot[0];
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        order[size++] = to[e];
                    }
                }
            }
            return level[t] >= 0;
        }

        long push(int u, int t, long limit) {
            if (u == t) return limit;
            for (; at[u] < head[u].size(); at[u]++) {
                int e = head[u].get(at[u])[0], v = to[e];
                if (cap[e] == 0 || level[v] != level[u] + 1) continue;
                long got = push(v, t, Math.min(limit, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
            return 0;
        }

        long flow(int s, int t) {
            long total = 0;
            while (layers(s, t)) {
                Arrays.fill(at, 0);
                long got;
                while ((got = push(s, t, INF * 100)) > 0) total += got;
            }
            return total;
        }
    }

    static long[] fishPerNight(int n, int[][] links, int[][] hired, long[][] nights) {
        int k = hired.length;
        long[] base = new long[1 << k];
        for (int mask = 0; mask < (1 << k); mask++) {
            Net net = new Net(n, links.length + k);
            for (int[] l : links) net.add(l[0], l[1], l[2]);
            for (int i = 0; i < k; i++)
                if ((mask >> i & 1) == 0) net.add(hired[i][0], hired[i][1], INF);
            base[mask] = net.flow(1, n);  // viz: cut
        }
        long[] answers = new long[nights.length];
        for (int j = 0; j < nights.length; j++) {
            long best = base[0];
            for (int mask = 1; mask < (1 << k); mask++) {
                long value = base[mask];
                for (int i = 0; i < k; i++)
                    if ((mask >> i & 1) == 1) value += nights[j][i];
                best = Math.min(best, value);
            }
            answers[j] = best;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[][] links = new int[m][3];
        for (int[] l : links)
            for (int i = 0; i < 3; i++) l[i] = in.nextInt();
        int[][] hired = new int[k][2];
        for (int[] h : hired)
            for (int i = 0; i < 2; i++) h[i] = in.nextInt();
        long[][] nights = new long[q][k];
        for (long[] night : nights)
            for (int i = 0; i < k; i++) night[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long a : fishPerNight(n, links, hired, nights)) out.append(a).append('\n');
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
