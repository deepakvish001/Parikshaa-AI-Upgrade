import java.io.*;
import java.util.*;

public class Main {
    // Arrays are 0-indexed by day. Return the smallest total cost.
    static long damCost(long s, int[] r, int[] d, int[] c, int[] p, int[] q) {
        java.util.TreeMap<Long, Long> piece = new java.util.TreeMap<>();  // slope -> length
        long right = s, value = 0, total = 0;
        for (int i = 0; i < r.length; i++) {
            right += r[i];
            value += (long) q[i] * d[i];
            while (!piece.isEmpty() && piece.firstKey() <= -p[i]) total -= piece.pollFirstEntry().getValue();
            if (d[i] > 0) piece.merge((long) q[i], (long) d[i], Long::sum);
            total += d[i];
            if (total < right) {
                piece.merge((long) -p[i], right - total, Long::sum);
            } else {
                long extra = total - right;
                while (extra > 0) {
                    var e = piece.pollFirstEntry();
                    long cut = Math.min(extra, e.getValue());
                    extra -= cut;
                    if (e.getValue() > cut) piece.put(e.getKey(), e.getValue() - cut);
                }
            }
            while (right > c[i]) {
                var e = piece.pollLastEntry();
                long cut = Math.min(right - c[i], e.getValue());
                value -= e.getKey() * cut;
                right -= cut;
                if (e.getValue() > cut) piece.put(e.getKey(), e.getValue() - cut);
            }
            total = right;  // viz: day
        }
        for (var e : piece.entrySet())
            if (e.getKey() > 0) value -= e.getKey() * e.getValue();
        return value;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        int[][] rows = new int[5][n];
        for (int[] row : rows)
            for (int i = 0; i < n; i++) row[i] = in.nextInt();
        System.out.println(damCost(s, rows[0], rows[1], rows[2], rows[3], rows[4]));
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
