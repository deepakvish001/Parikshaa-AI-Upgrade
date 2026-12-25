import java.io.*;
import java.util.*;

public class Main {
    static class Flow {
        int[] first, next, to;
        long[] cap;
        int used = 0;

        Flow(int n, int edges) {
            first = new int[n];
            Arrays.fill(first, -1);
            next = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            next[used] = first[u];
            first[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        long run(int s, int t) {
            int n = first.length;
            int[] level = new int[n], line = new int[n], path = new int[n];
            long total = 0;
            while (true) {
                Arrays.fill(level, -1);
                level[s] = 0;
                line[0] = s;
                int tail = 1;
                for (int i = 0; i < tail && level[t] < 0; i++) {
                    int u = line[i];
                    for (int e = first[u]; e != -1; e = next[e]) {
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[u] + 1;
                            line[tail++] = to[e];
                        }
                    }
                }
                if (level[t] < 0) return total;
                int[] at = first.clone();
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long push = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) push = Math.min(push, cap[path[i]]);
                        total += push;
                        int cut = 0;
                        for (int i = len - 1; i >= 0; i--) {
                            cap[path[i]] -= push;
                            cap[path[i] ^ 1] += push;
                            if (cap[path[i]] == 0) cut = i;
                        }
                        u = to[path[cut] ^ 1];
                        len = cut;
                        continue;
                    }
                    int e = at[u];
                    while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = next[e];
                    at[u] = e;
                    if (e != -1) {
                        path[len++] = e;
                        u = to[e];
                    } else if (len == 0) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                    }
                }
            }
        }
    }

    // value[1..n]; each need is {u, w}: u needs w. Return the answers at places 1..n (place 0 is not used).
    static long[] forcedPlans(int n, int[] value, int[][] needs) {
        final long INF = 1000000000000000L;
        int s = 0, t = n + 1;
        Flow flow = new Flow(n + 2, n + needs.length);
        long gains = 0;
        for (int i = 1; i <= n; i++) {
            if (value[i] > 0) {
                flow.add(s, i, value[i], 0);
                gains += value[i];
            } else {
                flow.add(i, t, -value[i], 0);
            }
        }
        for (int[] need : needs) flow.add(need[0], need[1], 1000000000, 0);
        long best = gains - flow.run(s, t);
        long[] saved = flow.cap.clone(), answer = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            answer[i] = best - flow.run(i, t);  // viz: force
            System.arraycopy(saved, 0, flow.cap, 0, saved.length);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] value = new int[n + 1];
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        int[][] needs = new int[m][2];
        for (int[] need : needs) {
            need[0] = in.nextInt();
            need[1] = in.nextInt();
        }
        long[] answer = forcedPlans(n, value, needs);
        StringBuilder text = new StringBuilder();
        for (int i = 1; i <= n; i++) text.append(answer[i]).append(i < n ? " " : "\n");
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
