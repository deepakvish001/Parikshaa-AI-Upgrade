import java.io.*;
import java.util.*;

public class Main {
    static int[] low, count, extra;

    // An event is {type, x}: a village for type 1, k for type 2. Return the answers of the type 2 events.
    static List<Integer> campStops(int n, int[] parent, int[][] events) {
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
            tin[v] = len;
            order[len++] = v;
            int m = 0;
            for (int c = head[v]; c != 0; c = next[c]) kids[m++] = c;
            while (m > 0) stack[depth++] = kids[--m];
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int base = 1;
        while (base < n) base *= 2;
        low = new int[2 * base];
        count = new int[2 * base];
        extra = new int[2 * base];
        Arrays.fill(low, 1000000);
        for (int i = 0; i < n; i++) {
            low[base + i] = 0;
            count[base + i] = 1;
        }
        for (int i = base - 1; i > 0; i--) pull(i);
        boolean[] closed = new boolean[n + 1];
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            int x = e[1];
            if (e[0] == 1) {
                closed[x] = !closed[x];
                cover(base, tin[x], tin[x] + size[x], closed[x] ? 1 : -1);  // viz: road
            } else {
                if (x > count[1]) {
                    answers.add(-1);
                    continue;
                }
                int i = 1, want = 0, k = x;
                while (i < base) {
                    want -= extra[i];
                    i *= 2;
                    if (low[i] != want) {
                        i++;
                    } else if (count[i] < k) {
                        k -= count[i];
                        i++;
                    }
                }
                answers.add(order[i - base]);  // viz: ask
            }
        }
        return answers;
    }

    static void pull(int i) {
        int a = low[2 * i], b = low[2 * i + 1];
        low[i] = Math.min(a, b) + extra[i];
        count[i] = (a <= b ? count[2 * i] : 0) + (b <= a ? count[2 * i + 1] : 0);
    }

    static void apply(int i, int delta) {
        low[i] += delta;
        extra[i] += delta;
    }

    static void cover(int base, int left, int right, int delta) {
        int first = left + base, last = right + base - 1;
        for (int a = first, b = last + 1; a < b; a >>= 1, b >>= 1) {
            if ((a & 1) == 1) apply(a++, delta);
            if ((b & 1) == 1) apply(--b, delta);
        }
        for (int i = first >> 1; i > 0; i >>= 1) pull(i);
        for (int i = last >> 1; i > 0; i >>= 1) pull(i);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[][] events = new int[q][2];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : campStops(n, parent, events)) out.append(a).append('\n');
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
