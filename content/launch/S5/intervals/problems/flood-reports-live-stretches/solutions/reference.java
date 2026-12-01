import java.io.*;
import java.util.*;

public class Main {
    // The flooded track is kept in a TreeMap start -> end of disjoint stretches. Stretches
    // that touch are always joined, so no two kept stretches overlap or touch.
    // After each report, gives {number of stretches, total flooded length}.
    static long[][] floodReports(int[] ls, int[] rs) {
        TreeMap<Integer, Integer> blocks = new TreeMap<>();
        long total = 0;
        long[][] res = new long[ls.length][];
        for (int k = 0; k < ls.length; k++) {
            int l = ls[k], r = rs[k];
            // The new report joins every stretch with start <= r and end >= l.
            Map.Entry<Integer, Integer> e;
            while ((e = blocks.floorEntry(r)) != null && e.getValue() >= l) {
                l = Math.min(l, e.getKey());
                r = Math.max(r, e.getValue());
                total -= e.getValue() - e.getKey();
                blocks.remove(e.getKey());
            }
            blocks.put(l, r);
            total += r - l;
            int count = blocks.size();
            res[k] = new long[] {count, total};  // viz: report
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] ls = new int[n], rs = new int[n];
        for (int k = 0; k < n; k++) {
            ls[k] = in.nextInt();
            rs[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] p : floodReports(ls, rs)) out.append(p[0]).append(' ').append(p[1]).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
