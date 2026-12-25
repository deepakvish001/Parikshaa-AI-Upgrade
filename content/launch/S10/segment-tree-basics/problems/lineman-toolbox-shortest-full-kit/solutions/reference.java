import java.io.*;
import java.util.*;

public class Main {
    static final int NONE = 1000000000;
    static int full;

    static class Node {
        int len, best = NONE, np, ns;
        int[] pm = new int[21], pl = new int[21], sm = new int[21], sl = new int[21];
    }

    static void leaf(Node t, int x) {
        t.len = 1;
        t.best = x == full ? 1 : NONE;
        t.np = t.ns = x != 0 ? 1 : 0;
        t.pm[0] = t.sm[0] = x;
        t.pl[0] = t.sl[0] = 1;
    }

    static int chain(int[] mask, int[] len, int k, int[] farMask, int[] farLen, int farK, int shift) {
        int have = k > 0 ? mask[k - 1] : 0;
        for (int i = 0; i < farK; i++)
            if ((have | farMask[i]) != have) {
                have |= farMask[i];
                mask[k] = have;
                len[k++] = shift + farLen[i];
            }
        return k;
    }

    // res must be a different object from a and b
    static void join(Node a, Node b, Node res) {
        res.len = a.len + b.len;
        res.best = Math.min(a.best, b.best);
        if (a.ns > 0 && b.np > 0) {
            int j = b.np - 1, most = b.pm[j];
            for (int i = 0; i < a.ns; i++) {
                if ((a.sm[i] | most) != full) continue;
                while (j > 0 && (a.sm[i] | b.pm[j - 1]) == full) j--;
                res.best = Math.min(res.best, a.sl[i] + b.pl[j]);
            }
        }
        System.arraycopy(a.pm, 0, res.pm, 0, a.np);
        System.arraycopy(a.pl, 0, res.pl, 0, a.np);
        res.np = chain(res.pm, res.pl, a.np, b.pm, b.pl, b.np, a.len);
        System.arraycopy(b.sm, 0, res.sm, 0, b.ns);
        System.arraycopy(b.sl, 0, res.sl, 0, b.ns);
        res.ns = chain(res.sm, res.sl, b.ns, a.sm, a.sl, a.ns, b.len);
    }

    // events[j] = {1, i, x} box of pole i becomes x, {2, l, r} question.
    static List<Integer> shortestKits(int b, int[] kit, int[][] events) {
        full = (1 << b) - 1;
        int n = kit.length, size = 1;
        while (size < n) size *= 2;
        Node[] tree = new Node[2 * size];
        for (int i = 0; i < 2 * size; i++) tree[i] = new Node();
        for (int i = 0; i < size; i++) leaf(tree[size + i], i < n ? kit[i] : 0);
        for (int node = size - 1; node > 0; node--) join(tree[2 * node], tree[2 * node + 1], tree[node]);
        List<Integer> answers = new ArrayList<>();
        int[] first = new int[64], last = new int[64];
        Node total = new Node(), spare = new Node();
        for (int[] e : events) {
            if (e[0] == 1) {
                int node = size + e[1] - 1;
                leaf(tree[node], e[2]);
                for (node /= 2; node > 0; node /= 2) join(tree[2 * node], tree[2 * node + 1], tree[node]);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = e[1] - 1 + size, hi = e[2] + size; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            total.len = total.np = total.ns = 0;
            total.best = NONE;
            for (int i = 0; i < f; i++) {
                join(total, tree[first[i]], spare);  // viz: block
                Node swap = total;
                total = spare;
                spare = swap;
            }
            answers.add(total.best < NONE ? total.best : -1);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), b = in.nextInt();
        int[] kit = new int[n];
        for (int i = 0; i < n; i++) kit[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : shortestKits(b, kit, events)) out.append(x).append('\n');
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
