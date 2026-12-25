import java.io.*;
import java.util.*;

public class Main {
    // ops[k] is {1, i, v, 0} or {2, l, r, g}. Return the answers of the type 2 operations.
    static List<Long> smallestStarts(int n, long H, long[] d, long[][] ops) {
        int size = 1;
        while (size < n) size *= 2;
        long[][] tree = new long[2 * size][];
        for (int k = size; k < 2 * size; k++) tree[k] = new long[] {k - size < n ? d[k - size] : 0, 0, H};
        for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
        List<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            if (op[0] == 1) {
                int k = size + (int) op[1] - 1;
                tree[k] = new long[] {op[2], 0, H};
                for (k /= 2; k > 0; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
                continue;
            }
            long g = op[3];
            long[] left = {0, 0, H}, right = {0, 0, H};
            for (int lo = (int) op[1] - 1 + size, hi = (int) op[2] + size; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left = join(left, tree[lo++]);  // viz: takel
                if ((hi & 1) == 1) right = join(tree[--hi], right);  // viz: taker
            }
            long[] whole = join(left, right);
            if (g > whole[2]) answers.add(-1L);
            else if (g <= whole[1]) answers.add(0L);
            else answers.add(Math.max(0L, g - whole[0]));  // viz: ans
        }
        return answers;
    }
    static long[] join(long[] a, long[] b) {
        long low = Math.min(b[2], Math.max(b[1], a[1] + b[0]));
        long high = Math.min(b[2], Math.max(b[1], a[2] + b[0]));
        return new long[] {a[0] + b[0], low, high};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long H = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextLong();
            op[1] = in.nextLong();
            op[2] = in.nextLong();
            if (op[0] == 2) op[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : smallestStarts(n, H, d, ops)) out.append(answer).append('\n');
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
