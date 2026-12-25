import java.io.*;
import java.util.*;

public class Main {
    static long[] px, py, ys;
    static int[] tree;
    static long total;

    static void add(int i, int by) {
        for (; i < tree.length; i += i & -i) tree[i] += by;
    }

    static void solve(int low, int high) {
        if (high - low < 2) return;
        int mid = (low + high) / 2;
        solve(low, mid);
        solve(mid, high);
        long[][] left = new long[mid - low][], right = new long[high - mid][];
        for (int i = low; i < high; i++) {
            long[] item = {px[i], Arrays.binarySearch(ys, py[i]) + 1};
            if (i < mid) left[i - low] = item;
            else right[i - mid] = item;
        }
        Arrays.sort(left, (u, v) -> Long.compare(u[0], v[0]));
        Arrays.sort(right, (u, v) -> Long.compare(u[0], v[0]));
        int at = 0;
        for (long[] item : right) {
            while (at < left.length && left[at][0] <= item[0]) add((int) left[at++][1], 1);
            for (int i = (int) item[1]; i > 0; i -= i & -i) total += tree[i];  // viz: right
        }
        while (at > 0) add((int) left[--at][1], -1);
    }

    // gold[i], silver[i], copper[i] are the grams of day i. Return the number of good stretches.
    static long goodStretches(int n, int[] gold, int[] silver, int[] copper) {
        px = new long[n + 1];
        py = new long[n + 1];
        for (int i = 0; i < n; i++) {
            px[i + 1] = px[i] + gold[i] - silver[i];
            py[i + 1] = py[i] + silver[i] - copper[i];
        }
        ys = py.clone();
        Arrays.sort(ys);
        tree = new int[n + 2];
        total = 0;
        solve(0, n + 1);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] gold = new int[n], silver = new int[n], copper = new int[n];
        for (int i = 0; i < n; i++) {
            gold[i] = in.nextInt();
            silver[i] = in.nextInt();
            copper[i] = in.nextInt();
        }
        System.out.println(goodStretches(n, gold, silver, copper));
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
