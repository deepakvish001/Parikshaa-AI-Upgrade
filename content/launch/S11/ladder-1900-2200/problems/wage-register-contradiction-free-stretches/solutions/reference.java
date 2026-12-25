import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, undo;
    static long[] offset;
    static int[][] rows;
    static int top;
    static long total;

    static boolean add(int i) {
        int a = rows[i][0], b = rows[i][1];
        long x = 0, y = 0, d = rows[i][2];
        while (parent[a] != a) { x += offset[a]; a = parent[a]; }
        while (parent[b] != b) { y += offset[b]; b = parent[b]; }
        if (a == b) return x - y == d;
        long gap = d - x + y;
        if (size[a] > size[b]) {
            int t = a;
            a = b;
            b = t;
            gap = -gap;
        }
        parent[a] = b;
        offset[a] = gap;
        size[b] += size[a];
        undo[top++] = a;
        return true;
    }

    static void back(int mark) {
        while (top > mark) {
            int a = undo[--top];
            size[parent[a]] -= size[a];
            parent[a] = a;
            offset[a] = 0;
        }
    }

    static void solve(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, mark = top;
        for (int i = mid; i < Math.min(hi + 1, first); i++) add(i);
        int end = Math.max(first, mid);
        while (end < last && add(end)) end++;
        total += end - mid;  // viz: found
        back(mark);
        for (int i = mid; i < Math.min(hi + 1, first); i++) add(i);
        solve(lo, mid - 1, first, end);
        back(mark);
        for (int i = Math.max(first, hi + 1); i < end; i++) add(i);
        solve(mid + 1, hi, end, last);
        back(mark);
    }

    // lines[i] = {a, b, d}: a had d more than b. Return the number of stretches that can be true.
    static long countStretches(int n, int[][] lines) {
        rows = lines;
        parent = new int[n + 1];
        size = new int[n + 1];
        undo = new int[n + 1];
        offset = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        top = 0;
        total = 0;
        solve(0, lines.length - 1, 0, lines.length);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lines = new int[m][3];
        for (int[] line : lines)
            for (int k = 0; k < 3; k++) line[k] = in.nextInt();
        System.out.println(countStretches(n, lines));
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
