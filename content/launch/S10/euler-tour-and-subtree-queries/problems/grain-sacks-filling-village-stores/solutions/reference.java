import java.io.*;
import java.util.*;

public class Main {
    static int n;

    // An event is {type, v, L} (L is 0 for types 2 and 3). Return the totals of the type 2 events.
    static List<Long> storeTotals(int count, int[] parent, long[] cap, long[][] events) {
        n = count;
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = n; v >= 2; v--) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] order = new int[n], stack = new int[n + 1], tin = new int[n + 1], size = new int[n + 1], kids = new int[n];
        int depth = 0, len = 0;
        stack[depth++] = 1;
        while (depth > 0) {
            int v = stack[--depth];
            order[len++] = v;
            tin[v] = len;
            int m = 0;
            for (int c = head[v]; c != 0; c = next[c]) kids[m++] = c;
            while (m > 0) stack[depth++] = kids[--m];
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        long[] room = new long[n + 1], held = new long[n + 1], have = new long[n + 1];
        for (int i = 1; i <= n; i++) room[i] = i & -i;
        List<Long> answers = new ArrayList<>();
        for (long[] e : events) {
            int kind = (int) e[0], v = (int) e[1];
            long left = e[2];
            int first = tin[v], after = tin[v] + size[v];
            if (kind == 1) {
                int pos = first;
                while (left > 0) {
                    pos = nextOpen(room, pos);
                    if (pos >= after) break;
                    int u = order[pos - 1];
                    long give = Math.min(left, cap[u] - have[u]);
                    have[u] += give;  // viz: fill
                    left -= give;
                    add(held, pos, give);
                    if (have[u] == cap[u]) {
                        add(room, pos, -1);
                        pos++;
                    }
                }
            } else if (kind == 2) {
                answers.add(total(held, after - 1) - total(held, first - 1));  // viz: ask
            } else if (have[v] > 0) {
                if (have[v] == cap[v]) add(room, first, 1);
                add(held, first, -have[v]);
                have[v] = 0;  // viz: empty
            }
        }
        return answers;
    }

    static void add(long[] tree, int i, long value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    }

    static long total(long[] tree, int i) {
        long result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    }

    static int nextOpen(long[] room, int pos) {
        long k = total(room, pos - 1) + 1;
        int at = 0;
        for (int step = Integer.highestOneBit(n); step > 0; step >>= 1) {
            if (at + step <= n && room[at + step] < k) {
                at += step;
                k -= room[at];
            }
        }
        return at + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt(), q = in.nextInt();
        int[] parent = new int[count + 1];
        long[] cap = new long[count + 1];
        for (int v = 2; v <= count; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= count; v++) cap[v] = in.nextLong();
        long[][] events = new long[q][3];
        for (long[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long a : storeTotals(count, parent, cap, events)) out.append(a).append('\n');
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
