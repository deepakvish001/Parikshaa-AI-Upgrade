import java.io.*;
import java.util.*;

public class Main {
    static int[] tree, first, motif, depth;
    static int kinds, n;

    static void change(int d, int by) {
        for (; d <= n; d += d & -d) tree[d] += by;
    }

    static void add(int u) {
        int c = motif[u], d = depth[u];
        if (first[c] == 0) kinds++;
        else if (d < first[c]) change(first[c], -1);
        else return;
        first[c] = d;
        change(d, 1);  // viz: mark
    }

    // teacher[i] and motif[i] are for weaver i, 1..n. questions[j] = {v, k}.
    static int[] generationsNeeded(int count, int[] teacher, int[] motifs, int[][] questions) {
        n = count;
        motif = motifs;
        int q = questions.length;
        int[] size = new int[n + 1], heavy = new int[n + 1], place = new int[n + 1], freeAt = new int[n + 1];
        int[] order = new int[n], chain = new int[n], head = new int[n + 1], nextAsk = new int[q], out = new int[q];
        depth = new int[n + 1];
        first = new int[n + 1];
        tree = new int[n + 1];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) {
            int p = teacher[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        freeAt[1] = 1;
        order[0] = 1;
        depth[1] = 1;
        for (int v = 2; v <= n; v++) {
            int p = teacher[v];
            depth[v] = depth[p] + 1;
            place[v] = freeAt[p];
            freeAt[p] += size[v];
            freeAt[v] = place[v] + 1;
            order[place[v]] = v;
        }
        Arrays.fill(out, -1);
        for (int j = 0; j < q; j++) {
            int v = questions[j][0];
            nextAsk[j] = head[v];
            head[v] = j + 1;
        }
        int step = Integer.highestOneBit(n);
        for (int top = 1; top <= n; top++) {
            if (top > 1 && heavy[teacher[top]] == top) continue;
            int len = 0;
            for (int v = top; v != 0; v = heavy[v]) chain[len++] = v;
            kinds = 0;
            int from = 0, to = 0;
            for (int x = len - 1; x >= 0; x--) {
                int v = chain[x], start = place[v], end = place[v] + size[v];
                if (to != 0) {
                    for (int i = start; i < from; i++) add(order[i]);
                    for (int i = to; i < end; i++) add(order[i]);
                } else {
                    for (int i = start; i < end; i++) add(order[i]);
                }
                from = start;
                to = end;
                for (int a = head[v]; a != 0; a = nextAsk[a - 1]) {
                    int need = questions[a - 1][1];
                    if (need > kinds) continue;
                    int at = 0;
                    for (int jump = step; jump > 0; jump >>= 1)
                        if (at + jump <= n && tree[at + jump] < need) {
                            at += jump;
                            need -= tree[at];
                        }
                    out[a - 1] = at + 1 - depth[v];  // viz: find
                }
            }
            for (int i = from; i < to; i++) {
                int c = motif[order[i]];
                if (first[c] != 0) {
                    change(first[c], -1);
                    first[c] = 0;
                }
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt(), q = in.nextInt();
        int[] motifs = new int[count + 1], teacher = new int[count + 1];
        for (int i = 1; i <= count; i++) motifs[i] = in.nextInt();
        for (int i = 2; i <= count; i++) teacher[i] = in.nextInt();
        int[][] questions = new int[q][2];
        for (int[] p : questions) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int g : generationsNeeded(count, teacher, motifs, questions)) sb.append(g).append('\n');
        System.out.print(sb);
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
