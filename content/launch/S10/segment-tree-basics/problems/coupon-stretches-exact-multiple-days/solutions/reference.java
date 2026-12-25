import java.io.*;
import java.util.*;

public class Main {
    static final class Block {
        long exact;
        int total;
        int[] pre, suf;
        Block(int m) {
            pre = new int[m];
            suf = new int[m];
        }
    }

    static Block leafBlock(int x, int m) {
        Block b = new Block(m);
        b.total = x % m;
        b.exact = b.total == 0 ? 1 : 0;
        b.pre[b.total] = 1;
        b.suf[b.total] = 1;
        return b;
    }

    static Block join(Block f, Block g, int m) {
        Block c = new Block(m);
        c.total = (f.total + g.total) % m;
        c.exact = f.exact + g.exact;
        for (int r = 0; r < m; r++) {
            c.exact += (long) f.suf[r] * g.pre[(m - r) % m];
            c.pre[r] = f.pre[r] + g.pre[(r - f.total + m) % m];
            c.suf[r] = g.suf[r] + f.suf[(r - g.total + m) % m];
        }
        return c;
    }

    // events[i] = {type, a, b}. Return the answers of type 2.
    static List<Long> couponStretches(int m, int[] units, int[][] events) {
        int n = units.length, size = 1;
        while (size < n) size *= 2;
        Block[] tree = new Block[2 * size];
        for (int v = 0; v < 2 * size; v++) tree[v] = new Block(m);
        for (int i = 0; i < n; i++) tree[size + i] = leafBlock(units[i], m);
        for (int v = size - 1; v > 0; v--) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);
        List<Long> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = size + e[1] - 1;
                tree[v] = leafBlock(e[2], m);
                for (v /= 2; v > 0; v /= 2) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);  // viz: pull
                continue;
            }
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left[a++] = lo++;
                if ((hi & 1) == 1) right[b++] = --hi;
            }
            while (b > 0) left[a++] = right[--b];
            Block acc = new Block(m);
            for (int k = 0; k < a; k++) {
                acc = join(acc, tree[left[k]], m);  // viz: join
            }
            answers.add(acc.exact);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] units = new int[n];
        for (int i = 0; i < n; i++) units[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long a : couponStretches(m, units, events)) sb.append(a).append('\n');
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
