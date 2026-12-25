import java.io.*;
import java.util.*;

public class Main {
    static void add(long[] tree, int at, long value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    // ops[k] is {1, l, r, a, d} or {2, i, 0, 0, 0}. Return the answers of the type 2 messages.
    static List<Long> poleCharges(int n, int[][] ops) {
        long[] slope = new long[n + 1], base = new long[n + 1];
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                int l = op[1], r = op[2];
                long a = op[3], d = op[4];
                add(slope, l, d);
                add(slope, r + 1, -d);
                add(base, l, a - d * l);
                add(base, r + 1, d * l - a);  // viz: order
            } else {
                long s = 0, b = 0;
                for (int at = op[1]; at > 0; at -= at & -at) {
                    s += slope[at];
                    b += base[at];
                }
                out.add(s * op[1] + b);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] ops = new int[q][5];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            int size = op[0] == 1 ? 5 : 2;
            for (int k = 1; k < size; k++) op[k] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long x : poleCharges(n, ops)) sb.append(x).append('\n');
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
