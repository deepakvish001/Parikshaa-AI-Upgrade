import java.io.*;
import java.util.*;

public class Main {
    static int n;

    // parent[v] for v = 2..size; an event is {type, v, x, k} (x and k are 0 for type 2). Return the type 2 totals.
    static List<Long> snowTotals(int count, int[] parent, int[][] events) {
        n = count;
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] order = new int[n], stack = new int[n], tin = new int[n + 1], size = new int[n + 1];
        long[] deep = new long[n + 1], below = new long[n + 1];
        int top = 0, len = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            order[len++] = v;
            tin[v] = len;
            if (v > 1) deep[v] = deep[parent[v]] + 1;
            below[v] = deep[v];
            for (int c = head[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) {
            size[parent[order[i]]] += size[order[i]];
            below[parent[order[i]]] += below[order[i]];
        }
        long[] flat = new long[n + 2], slope = new long[n + 2], own = new long[n + 2];
        List<Long> answers = new ArrayList<>();
        for (int[] e : events) {
            int v = e[1], x = e[2], k = e[3];
            int first = tin[v], after = tin[v] + size[v];
            if (e[0] == 1) {
                long base = x - k * deep[v];
                add(flat, first, base);  // viz: snow
                add(flat, after, -base);
                add(slope, first, k);
                add(slope, after, -k);
                add(own, first, (long) size[v] * x + k * (below[v] - deep[v] * size[v]));
            } else {
                long above = size[v] * total(flat, first) + below[v] * total(slope, first);
                long under = total(own, after - 1) - total(own, first);
                answers.add(above + under);  // viz: ask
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

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt(), q = in.nextInt();
        int[] parent = new int[count + 1];
        for (int v = 2; v <= count; v++) parent[v] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) {
                e[2] = in.nextInt();
                e[3] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (long a : snowTotals(count, parent, events)) out.append(a).append('\n');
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
