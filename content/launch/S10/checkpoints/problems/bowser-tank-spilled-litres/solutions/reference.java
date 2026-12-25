import java.io.*;
import java.util.*;

public class Main {
    static long cap;

    // a block: {shift, floor, ceiling, spill from 0, spill from C}
    static long levelAfter(long[] t, long x) {
        return Math.min(t[2], Math.max(t[1], x + t[0]));
    }

    static long spillFrom(long[] t, long x) {
        return t[3] + Math.max(0L, x - (cap - (t[4] - t[3])));
    }

    static long[] leaf(long v) {
        return new long[] {v, Math.min(cap, Math.max(0L, v)), Math.min(cap, Math.max(0L, cap + v)), Math.max(0L, v - cap), Math.max(0L, v)};
    }

    static long[] joinBlocks(long[] a, long[] b) {
        return new long[] {a[0] + b[0], levelAfter(b, a[1]), levelAfter(b, a[2]),
            spillFrom(a, 0) + spillFrom(b, levelAfter(a, 0)), spillFrom(a, cap) + spillFrom(b, levelAfter(a, cap))};
    }

    // op = {1, i, v, 0} or {2, l, r, x}. Return {level, spilled} for each kind 2.
    static List<long[]> tankLog(long C, long[] d, int[][] ops) {
        cap = C;
        int size = 1;
        while (size < d.length) size *= 2;
        long[][] tree = new long[2 * size][];
        for (int i = 0; i < size; i++) tree[size + i] = leaf(i < d.length ? d[i] : 0);
        for (int node = size - 1; node > 0; node--) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
        List<long[]> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] op : ops) {
            if (op[0] == 1) {
                int node = size + op[1] - 1;
                tree[node] = leaf(op[2]);
                for (node /= 2; node > 0; node /= 2) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
                continue;
            }
            int nl = 0, nr = 0;
            for (int a = size + op[1] - 1, b = size + op[2]; a < b; a /= 2, b /= 2) {
                if ((a & 1) == 1) left[nl++] = a++;
                if ((b & 1) == 1) right[nr++] = --b;
            }
            while (nr > 0) left[nl++] = right[--nr];
            long x = op[3];
            long total = 0;
            for (int k = 0; k < nl; k++) {
                long spill = spillFrom(tree[left[k]], x);
                x = levelAfter(tree[left[k]], x);
                total += spill;  // viz: block
            }
            answers.add(new long[] {x, total});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long C = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            for (int j = 0; j < 3; j++) op[j] = in.nextInt();
            if (op[0] == 2) op[3] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] a : tankLog(C, d, ops)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
