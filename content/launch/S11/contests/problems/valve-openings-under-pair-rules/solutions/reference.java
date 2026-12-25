import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to;
    static int edges;

    static void arc(int a, int b) {
        to[edges] = b;
        nxt[edges] = head[a];
        head[a] = edges++;
    }

    static void either(int a, int b) {
        arc(a ^ 1, b);
        arc(b ^ 1, a);
    }

    static int on(int i, int level, int k) {
        return 2 * (i * (k + 2) + Math.min(Math.max(level, 0), k + 1));
    }

    static int[] componentsOf(int size) {
        int timer = 0, found = 0, sp = 0;
        int[] index = new int[size], low = new int[size], comp = new int[size], ptr = head.clone();
        int[] stk = new int[size], work = new int[size];
        Arrays.fill(comp, -1);
        for (int root = 0; root < size; root++) {
            if (index[root] != 0) continue;
            index[root] = low[root] = ++timer;
            stk[sp++] = root;
            int top = 0;
            work[0] = root;
            while (top >= 0) {
                int x = work[top];
                if (ptr[x] >= 0) {
                    int y = to[ptr[x]];
                    ptr[x] = nxt[ptr[x]];
                    if (index[y] == 0) {
                        index[y] = low[y] = ++timer;
                        stk[sp++] = y;
                        work[++top] = y;
                    } else if (comp[y] < 0) low[x] = Math.min(low[x], index[y]);
                } else {
                    top--;
                    if (top >= 0) low[work[top]] = Math.min(low[work[top]], low[x]);
                    if (low[x] == index[x]) {
                        int y;
                        do {
                            y = stk[--sp];
                            comp[y] = found;
                        } while (y != x);
                        found++;
                    }
                }
            }
        }
        return comp;
    }

    // rules[j] = {type, u, v, c}. Return n openings, or an empty array when none exist.
    static int[] valveSettings(int n, int k, int[][] rules) {
        int size = 2 * n * (k + 2);
        int cap = 2 * (n * (k + 3) + rules.length * (k + 1));
        head = new int[size];
        nxt = new int[cap];
        to = new int[cap];
        edges = 0;
        Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            either(on(i, 0, k), on(i, 0, k));
            either(on(i, k + 1, k) ^ 1, on(i, k + 1, k) ^ 1);
            for (int level = 0; level <= k; level++) either(on(i, level + 1, k) ^ 1, on(i, level, k));
        }
        for (int[] r : rules) {
            int type = r[0], u = r[1] - 1, v = r[2] - 1, c = r[3];  // viz: rule
            for (int level = 0; level <= k; level++) {
                if (type == 1) either(on(u, level, k) ^ 1, on(v, c - level + 1, k) ^ 1);
                else if (type == 2) either(on(u, level + 1, k), on(v, c - level, k));
                else either(on(u, level, k) ^ 1, on(v, level - c, k));
            }
        }
        int[] comp = componentsOf(size);
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            int best = 0;
            for (int level = 0; level <= k + 1; level++) {
                int x = on(i, level, k);
                if (comp[x] == comp[x ^ 1]) return new int[0];
                if (level <= k && comp[x] < comp[x ^ 1]) best = level;
            }
            values[i] = best;  // viz: value
        }
        return values;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] rules = new int[m][4];
        for (int[] r : rules)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        int[] values = valveSettings(n, k, rules);
        if (values.length == 0) System.out.println("NO");
        else {
            StringBuilder out = new StringBuilder("YES\n");
            for (int i = 0; i < n; i++) out.append(values[i]).append(i + 1 < n ? ' ' : '\n');
            System.out.print(out);
        }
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
