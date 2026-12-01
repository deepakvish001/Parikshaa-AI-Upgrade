import java.util.*;

public class Main {
    // Events in Java: int[][] of {time, change}. The comparator checks the time, then the
    // change, so -1 (end) comes before +1 (start) at the same time: right for [s, e).
    static int sweep(int[][] ev) {
        int cur = 0, best = 0;
        for (int[] x : ev) {
            cur += x[1];
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        int[][] v = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
        int n = v.length;
        int[][] ev = new int[2 * n][];
        for (int i = 0; i < n; i++) ev[i] = new int[]{v[i][0], +1};      // all starts first ...
        for (int i = 0; i < n; i++) ev[n + i] = new int[]{v[i][1], -1};  // ... then all ends
        StringBuilder out = new StringBuilder();

        int[][] a = ev.clone();
        Arrays.sort(a, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        out.append("sort by (time, change): ").append(sweep(a)).append("\n");

        int[][] b = ev.clone();  // a bug: time only, so ties keep the input order (starts first)
        Arrays.sort(b, (x, y) -> Integer.compare(x[0], y[0]));
        out.append("sort by time only: ").append(sweep(b)).append("\n");

        TreeMap<Integer, Integer> cal = new TreeMap<>();  // the calendar way: time -> total change, in key order
        for (int[] p : v) {
            cal.merge(p[0], 1, Integer::sum);
            cal.merge(p[1], -1, Integer::sum);
        }
        int cur = 0, best = 0;
        for (int d : cal.values()) {
            cur += d;
            best = Math.max(best, cur);
        }
        out.append("calendar map: ").append(best).append("\n");
        System.out.print(out);
    }
}
