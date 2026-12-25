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

    static final long INF = 1000000000000000L;
    static Flow flow;
    static long[] empty;

    // the best set for grant x, as its line {gains, kilometres}
    static long[] plan(int n, long[] gain, long[] km, long x) {
        int s = 0, t = n + 1;
        flow.cap = empty.clone();
        for (int i = 1; i <= n; i++) {
            long worth = gain[i] + km[i] * x;
            if (worth > 0) flow.cap[4 * i - 4] = worth;
            else flow.cap[4 * i - 2] = -worth;
        }
        flow.run(s, t);
        int[] built = new int[n + 2];
        boolean[] seen = new boolean[n + 2];
        seen[s] = true;
        int tail = 1;
        long[] line = new long[2];
        for (int i = 0; i < tail; i++) {
            int u = built[i];
            line[0] += gain[u];
            line[1] += km[u];
            for (int e = flow.first[u]; e != -1; e = flow.next[e]) {
                if (flow.cap[e] > 0 && !seen[flow.to[e]]) {
                    seen[flow.to[e]] = true;
                    built[tail++] = flow.to[e];
                }
            }
        }
        return line;  // viz: plan
    }

    static long at(long[] a, long x) {
        return a[0] + a[1] * x;
    }

    static class Part {
        long lo, hi;
        long[] a, b;

        Part(long lo, long[] a, long hi, long[] b) {
            this.lo = lo;
            this.a = a;
            this.hi = hi;
            this.b = b;
        }
    }

    // gain[1..n], km[1..n]; rules[i] = {u, v}. Return the answers in the order of the grants.
    static long[] bestTotals(int n, long[] gain, long[] km, int[][] rules, int[] grants) {
        flow = new Flow(n + 2, 2 * n + rules.length);
        for (int i = 1; i <= n; i++) {
            flow.add(0, i, 0, 0);
            flow.add(i, n + 1, 0, 0);
        }
        for (int[] r : rules) flow.add(r[0], r[1], INF, 0);
        empty = flow.cap.clone();
        long low = grants[0], high = grants[0];
        for (int x : grants) {
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        long[] last = plan(n, gain, km, high);
        ArrayDeque<Part> todo = new ArrayDeque<>();
        todo.push(new Part(low, plan(n, gain, km, low), high, last));
        TreeMap<Long, long[]> lines = new TreeMap<>();
        while (!todo.isEmpty()) {
            Part part = todo.pop();
            long lo = part.lo, hi = part.hi;
            long[] a = part.a, b = part.b;
            if (at(a, hi) == at(b, hi)) {
                lines.put(lo, a);
                continue;
            }
            if (at(a, lo) == at(b, lo)) {
                lines.put(lo, b);
                continue;
            }
            long x = (a[0] - b[0]) / (b[1] - a[1]);
            if (x > lo) {
                long[] c = plan(n, gain, km, x);
                if (at(c, x) > at(a, x)) {
                    todo.push(new Part(x, c, hi, b));
                    todo.push(new Part(lo, a, x, c));
                    continue;
                }
            }
            lines.put(lo, a);
            x++;
            if (x < hi) {
                long[] c = plan(n, gain, km, x);
                if (at(c, x) > at(b, x)) {
                    todo.push(new Part(x, c, hi, b));
                    continue;
                }
            }
            lines.put(x, b);
        }
        lines.put(high, last);
        long[] answer = new long[grants.length];
        for (int i = 0; i < grants.length; i++) {
            answer[i] = at(lines.floorEntry((long) grants[i]).getValue(), grants[i]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] gain = new long[n + 2], km = new long[n + 2];
        for (int i = 1; i <= n; i++) gain[i] = in.nextInt();
        for (int i = 1; i <= n; i++) km[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int[] r : rules) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        int[] grants = new int[q];
        for (int i = 0; i < q; i++) grants[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : bestTotals(n, gain, km, rules, grants)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
