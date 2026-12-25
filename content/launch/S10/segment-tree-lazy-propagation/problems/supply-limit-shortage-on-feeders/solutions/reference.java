import java.io.*;
import java.util.*;

public class Main {
    static int[][] ordered;
    static long[][] prefix;
    static long[] total;
    static int[] tag;

    static void build(int node, int lo, int hi, int[] demand) {
        if (lo == hi) {
            ordered[node] = new int[] {demand[lo - 1]};
        } else {
            int mid = (lo + hi) / 2;
            build(2 * node, lo, mid, demand);
            build(2 * node + 1, mid + 1, hi, demand);
            int[] a = ordered[2 * node], b = ordered[2 * node + 1];
            int[] c = new int[a.length + b.length];
            int i = 0, j = 0;
            for (int k = 0; k < c.length; k++) {
                if (j == b.length || (i < a.length && a[i] <= b[j])) c[k] = a[i++];
                else c[k] = b[j++];
            }
            ordered[node] = c;
        }
        prefix[node] = new long[ordered[node].length + 1];
        for (int k = 0; k < ordered[node].length; k++) prefix[node][k + 1] = prefix[node][k] + ordered[node][k];
    }

    static void apply(int node, int v) {
        int left = 0, right = ordered[node].length;
        while (left < right) {
            int mid = (left + right) / 2;
            if (ordered[node][mid] <= v) left = mid + 1;
            else right = mid;
        }
        int m = ordered[node].length;
        total[node] = prefix[node][m] - prefix[node][left] - (long) v * (m - left);
        tag[node] = v;
    }

    static void push(int node) {
        if (tag[node] >= 0) {
            apply(2 * node, tag[node]);
            apply(2 * node + 1, tag[node]);
            tag[node] = -1;
        }
    }

    static void update(int node, int lo, int hi, int l, int r, int v) {
        if (l <= lo && hi <= r) {
            apply(node, v);
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (l <= mid) update(2 * node, lo, mid, l, r, v);
        if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, v);
        total[node] = total[2 * node] + total[2 * node + 1];
    }

    static long ask(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return total[node];
        push(node);
        int mid = (lo + hi) / 2;
        long got = 0;
        if (l <= mid) got += ask(2 * node, lo, mid, l, r);
        if (r > mid) got += ask(2 * node + 1, mid + 1, hi, l, r);
        return got;
    }

    // ops[i] is {type, l, r, v}. Return the answers of the type 2 operations.
    static List<Long> shortage(int n, int[] demand, int[][] ops) {
        ordered = new int[4 * n][];
        prefix = new long[4 * n][];
        total = new long[4 * n];
        tag = new int[4 * n];
        Arrays.fill(tag, -1);
        build(1, 1, n, demand);
        List<Long> answers = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) update(1, 1, n, op[1], op[2], op[3]);  // viz: cover
            else answers.add(ask(1, 1, n, op[1], op[2]));  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] demand = new int[n];
        for (int i = 0; i < n; i++) demand[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            op[2] = in.nextInt();
            if (op[0] == 1) op[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : shortage(n, demand, ops)) text.append(x).append('\n');
        System.out.print(text);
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
