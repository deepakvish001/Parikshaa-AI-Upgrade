import java.io.*;
import java.util.*;

public class Main {
    static int[] len, savedAt, savedValue;
    static int saved, best;
    static boolean keeping;

    static void write(int at, int v) {
        if (keeping) {
            savedAt[saved] = at;
            savedValue[saved++] = len[at];
        }
        len[at] = v;
    }

    static void light(int p) {
        int a = len[p - 1], b = len[p + 1], all = a + b + 1;
        write(p, all);
        write(p - a, all);
        write(p + b, all);
        if (all > best) best = all;
    }

    static int below(int[] values, int v) {
        int lo = 0, hi = values.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // eras[i] = {x, y}. Return one length for each.
    static int[] longestStretches(int[] year, int[][] eras) {
        int n = year.length, q = eras.length;
        long[] byYear = new long[n];
        for (int i = 0; i < n; i++) byYear[i] = year[i] * 100000L + i + 1;
        Arrays.sort(byYear);
        int[] pos = new int[n], values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = (int) (byYear[i] / 100000);
            pos[i] = (int) (byYear[i] % 100000);
        }
        int S = n / ((int) Math.sqrt(q) + 1) + 1;
        len = new int[n + 2];
        savedAt = new int[3 * S + 3];
        savedValue = new int[3 * S + 3];
        int[] out = new int[q];
        List<int[]> asks = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int l = below(values, eras[i][0]), r = below(values, eras[i][1] + 1);
            if (l < r) asks.add(new int[] {l / S, r, l, i});
        }
        asks.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        int block = -1, right = 0, edge = 0;
        for (int[] a : asks) {
            int b = a[0], r = a[1], l = a[2], id = a[3];
            if (b != block) {
                block = b;
                edge = (b + 1) * S;
                right = edge;
                Arrays.fill(len, 0);
                best = 0;
            }
            while (right < r) light(pos[right++]);
            int before = best;
            keeping = true;
            for (int i = l; i < Math.min(r, edge); i++) light(pos[i]);
            out[id] = best;  // viz: ask
            while (saved > 0) {
                saved--;
                len[savedAt[saved]] = savedValue[saved];
            }
            keeping = false;
            best = before;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] year = new int[n];
        for (int i = 0; i < n; i++) year[i] = in.nextInt();
        int[][] eras = new int[q][];
        for (int i = 0; i < q; i++) eras[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder sb = new StringBuilder();
        for (int v : longestStretches(year, eras)) sb.append(v).append('\n');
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
