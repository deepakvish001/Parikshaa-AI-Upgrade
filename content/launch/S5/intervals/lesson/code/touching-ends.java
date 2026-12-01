import java.util.*;

public class Main {
    // The same buses, counted with two tie-breaks.
    // Half-open [s, e): a leave at t and an arrival at t never meet, so -1 goes first.
    // Closed [s, e]: both are there at minute t, so +1 goes first.
    static int peak(int[][] v, boolean leaveFirst, List<Integer> when) {
        int[][] ev = new int[2 * v.length][];
        for (int i = 0; i < v.length; i++) {
            ev[2 * i] = new int[]{v[i][0], +1};
            ev[2 * i + 1] = new int[]{v[i][1], -1};
        }
        Arrays.sort(ev, (a, b) -> {
            if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
            return leaveFirst ? Integer.compare(a[1], b[1]) : Integer.compare(b[1], a[1]);
        });
        int cur = 0, best = 0;
        for (int[] x : ev) {
            cur += x[1];
            if (cur > best) {
                best = cur;
                when.clear();
            }
            if (cur == best && x[1] == +1) when.add(x[0]);
        }
        return best;
    }

    static int blocks(int[][] given, int gap) {  // merge, joining when l <= last end + gap
        int[][] v = given.clone();
        Arrays.sort(v, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int n = 0, end = 0;
        for (int[] p : v) {
            if (n == 0 || p[0] > end + gap) {
                n++;  // a new block starts here
                end = p[1];
            } else {
                end = Math.max(end, p[1]);
            }
        }
        return n;
    }

    public static void main(String[] args) {
        int[][] buses = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
        StringBuilder out = new StringBuilder();
        for (boolean leaveFirst : new boolean[]{true, false}) {
            List<Integer> when = new ArrayList<>();
            int p = peak(buses, leaveFirst, when);
            out.append(leaveFirst ? "half-open, leave first: " : "closed, arrive first: ").append(p).append(" bays, reached at");
            for (int t : when) out.append(" ").append(t);
            out.append("\n");
        }
        // Whole km posts: [3,7] and [8,10] cover posts 3..7 and 8..10, with no missing post between.
        int[][] posts = {{3, 7}, {8, 10}, {12, 15}};
        out.append("posts as segments (l <= end): ").append(blocks(posts, 0)).append(" blocks\n");
        out.append("posts as whole numbers (l <= end + 1): ").append(blocks(posts, 1)).append(" blocks\n");
        System.out.print(out);
    }
}
