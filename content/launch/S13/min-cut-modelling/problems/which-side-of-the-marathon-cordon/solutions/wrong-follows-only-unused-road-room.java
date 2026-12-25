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

    // each road is {u, v, c}; each question is {u, v}. Return the answers in order.
    static String[] cordonQuestions(int n, int[][] roads, int[][] questions) {
        String[] verdict = new String[questions.length];
        Arrays.fill(verdict, "NEVER");
        Flow flow = new Flow(n + 1, roads.length);
        for (int[] r : roads) flow.add(r[0], r[1], r[2], 0);
        flow.run(1, n);
        boolean[][] reach = new boolean[n + 1][n + 1];
        int[] todo = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            boolean[] seen = reach[start];
            seen[start] = true;
            int top = 0;
            todo[top++] = start;
            while (top > 0) {
                int u = todo[--top];
                for (int e = flow.first[u]; e != -1; e = flow.next[e]) {
                    if (e % 2 == 0 && flow.cap[e] > 0 && !seen[flow.to[e]]) {
                        seen[flow.to[e]] = true;
                        todo[top++] = flow.to[e];
                    }
                }
            }
        }
        for (int i = 0; i < questions.length; i++) {
            int u = questions[i][0], v = questions[i][1];
            boolean never = reach[u][v] || reach[1][v] || reach[u][n];
            boolean always = reach[1][u] && reach[v][n];
            verdict[i] = never ? "NEVER" : always ? "ALWAYS" : "SOMETIMES";  // viz: ask
        }
        return verdict;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][3], questions = new int[q][2];
        for (int[] r : roads) for (int k = 0; k < 3; k++) r[k] = in.nextInt();
        for (int[] a : questions) for (int k = 0; k < 2; k++) a[k] = in.nextInt();
        System.out.println(String.join("\n", cordonQuestions(n, roads, questions)));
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
