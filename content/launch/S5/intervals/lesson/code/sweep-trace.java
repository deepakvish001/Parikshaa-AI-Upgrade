import java.util.*;

public class Main {
    // The dry run: the sweep over 4 half-open intervals, one line per event.
    public static void main(String[] args) {
        int[][] v = {{1, 5}, {2, 4}, {3, 7}, {4, 8}};
        StringBuilder out = new StringBuilder("intervals:");
        for (int[] p : v) out.append(" [").append(p[0]).append(",").append(p[1]).append(")");
        out.append("\n");
        int[][] ev = new int[2 * v.length][];
        for (int i = 0; i < v.length; i++) {
            ev[2 * i] = new int[]{v[i][0], +1};
            ev[2 * i + 1] = new int[]{v[i][1], -1};
        }
        // time first, then -1 before +1
        Arrays.sort(ev, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        out.append("sorted events:");
        for (int[] x : ev) out.append(" ").append(x[0]).append(x[1] > 0 ? "+" : "-");
        out.append("\n");
        int cur = 0, best = 0;
        for (int[] x : ev) {
            cur += x[1];
            best = Math.max(best, cur);
            out.append("at ").append(x[0]).append(x[1] > 0 ? " start" : " end").append(": count ").append(cur)
               .append(", best ").append(best).append("\n");
        }
        out.append("answer: ").append(best).append("\n");
        System.out.print(out);
    }
}
