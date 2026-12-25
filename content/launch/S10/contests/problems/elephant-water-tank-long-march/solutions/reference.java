import java.io.*;
import java.util.*;

public class Main {
    // ops[j] = {kind, i, v}. Return the answers of the operations of kind 2.
    static List<Integer> longMarch(long cap, int[] a, int[][] ops) {
        int n = a.length, size = 1;
        while (size < n) size *= 2;
        long[] s = new long[2 * size], c = new long[2 * size], need = new long[2 * size];
        Arrays.fill(c, cap);
        for (int i = 0; i < n; i++) leaf(s, c, need, size + i, cap, a[i]);
        for (int k = size - 1; k > 0; k--) pull(s, c, need, k);
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int kind = op[0], i = op[1], v = op[2];
            if (kind == 1) {
                leaf(s, c, need, size + i - 1, cap, v);
                for (int k = (size + i - 1) / 2; k > 0; k /= 2) pull(s, c, need, k);
                continue;
            }
            long water = v;
            int k = size + i - 1, answer = -1;
            while (true) {
                if (water >= need[k]) {
                    water = Math.min(water + s[k], c[k]);
                    while ((k & 1) == 1) k /= 2;
                    if (k == 0) break;
                    k++;
                    continue;
                }
                while (k < size) {
                    k *= 2;
                    if (water >= need[k]) {
                        water = Math.min(water + s[k], c[k]);
                        k++;
                    }
                }
                answer = k - size + 1;
                break;
            }
            if (answer > n) answer = -1;
            out.add(answer);  // viz: march
        }
        return out;
    }
    static final long NEVER = 1000000000000000000L;

    static void leaf(long[] s, long[] c, long[] need, int k, long cap, long v) {
        s[k] = v;
        c[k] = Math.min(cap, cap + v);
        need[k] = cap + v >= 0 ? Math.max(0, -v) : NEVER;
    }

    static void pull(long[] s, long[] c, long[] need, int k) {
        int x = 2 * k, y = 2 * k + 1;
        s[k] = s[x] + s[y];
        c[k] = Math.min(c[x] + s[y], c[y]);
        need[k] = c[x] < need[y] ? NEVER : Math.max(need[x], need[y] - s[x]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long cap = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops)
            for (int j = 0; j < 3; j++) op[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : longMarch(cap, a, ops)) sb.append(x).append('\n');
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
