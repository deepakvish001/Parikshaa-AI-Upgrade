import java.io.*;
import java.util.*;

public class Main {
    static long[] x, sw, swx, total;
    static int[] tag;

    static void apply(int node, int a, int b, int p) {
        int m = Math.min(Math.max(p, a - 1), b);
        long at = x[p];
        total[node] = at * (sw[m] - sw[a - 1]) - (swx[m] - swx[a - 1]) + (swx[b] - swx[m]) - at * (sw[b] - sw[m]);
        tag[node] = p;
    }

    static void push(int node, int a, int mid, int b) {
        if (tag[node] != 0) {
            apply(2 * node, a, mid, tag[node]);
            apply(2 * node + 1, mid + 1, b, tag[node]);
            tag[node] = 0;
        }
    }

    static void update(int node, int a, int b, int l, int r, int p) {
        if (l <= a && b <= r) { apply(node, a, b, p); return; }
        int mid = (a + b) / 2;
        push(node, a, mid, b);
        if (l <= mid) update(2 * node, a, mid, l, r, p);
        if (r > mid) update(2 * node + 1, mid + 1, b, l, r, p);
        total[node] = total[2 * node] + total[2 * node + 1];
    }

    static long query(int node, int a, int b, int l, int r) {
        if (l <= a && b <= r) return total[node];
        int mid = (a + b) / 2;
        push(node, a, mid, b);
        long res = 0;
        if (l <= mid) res = query(2 * node, a, mid, l, r);
        if (r > mid) res += query(2 * node + 1, mid + 1, b, l, r);
        return res;
    }

    // ops holds {1, l, r, p} or {2, l, r, 0}, all 1-based. Return the answers of type 2.
    static List<Long> wireCost(int n, int[] pos, int[] w, int[][] ops) {
        x = new long[n + 1];
        sw = new long[n + 1];
        swx = new long[n + 1];
        total = new long[4 * n];
        tag = new int[4 * n];
        for (int i = 1; i <= n; i++) {
            x[i] = pos[i - 1];
            sw[i] = sw[i - 1] + w[i - 1];
            swx[i] = swx[i - 1] + (long) w[i - 1] * pos[i - 1];
        }
        apply(1, 1, n, 1);
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            int kind = op[0], l = op[1], r = op[2];  // viz: entry
            if (kind == 1) update(1, 1, n, l, r, op[3]);
            else out.add(query(1, 1, n, l, r));
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] pos = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) pos[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            op[2] = in.nextInt();
            if (op[0] == 1) op[3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : wireCost(n, pos, w, ops)) sb.append(v).append('\n');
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
