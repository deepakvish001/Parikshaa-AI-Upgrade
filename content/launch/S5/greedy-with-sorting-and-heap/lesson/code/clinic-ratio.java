import java.util.*;

// Worked example 3: one doctor, patients waiting. Patient i needs t minutes and has
// an urgency weight w. Minimise the sum of w * (minute the patient is done).
// Exchange argument: i goes before j when t_i * w_j < t_j * w_i (the ratio t / w,
// compared without division). Checked against every order.
public class Main {
    static long seed = 31;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static long cost(int[][] p, int[] order) {  // p[i] = {t, w}
        long clock = 0, sum = 0;
        for (int i : order) { clock += p[i][0]; sum += clock * p[i][1]; }
        return sum;
    }

    static int[] toInts(Integer[] a) {
        int[] r = new int[a.length];
        for (int i = 0; i < a.length; i++) r[i] = a[i];
        return r;
    }

    static Integer[] ids(int n) {
        Integer[] a = new Integer[n];
        for (int i = 0; i < n; i++) a[i] = i;
        return a;
    }

    static int[] byRatio(int[][] p) {
        Integer[] order = ids(p.length);  // Arrays.sort on objects is stable
        Arrays.sort(order, (i, j) -> Long.compare((long) p[i][0] * p[j][1], (long) p[j][0] * p[i][1]));
        return toInts(order);
    }

    static long best;
    static void permute(int[][] p, int[] order, int k) {
        if (k == order.length) { best = Math.min(best, cost(p, order)); return; }
        for (int i = k; i < order.length; i++) {
            int t = order[k]; order[k] = order[i]; order[i] = t;
            permute(p, order, k + 1);
            t = order[k]; order[k] = order[i]; order[i] = t;
        }
    }

    static long bestOfAll(int[][] p) {
        best = Long.MAX_VALUE;
        permute(p, toInts(ids(p.length)), 0);
        return best;
    }

    public static void main(String[] args) {
        int[][] p = {{4, 1}, {2, 3}, {6, 5}, {1, 1}, {3, 6}, {5, 2}, {2, 2}};  // {t, w}
        StringBuilder out = new StringBuilder("ratio order:");
        int[] order = byRatio(p);
        for (int i : order) out.append(" P").append(i + 1);
        out.append("\ncost by ratio t / w: ").append(cost(p, order)).append("\n");

        Integer[] o2 = ids(p.length);
        Arrays.sort(o2, (i, j) -> Integer.compare(p[i][0], p[j][0]));
        out.append("cost by shortest t first: ").append(cost(p, toInts(o2))).append("\n");
        o2 = ids(p.length);
        Arrays.sort(o2, (i, j) -> Integer.compare(p[j][1], p[i][1]));
        out.append("cost by biggest w first: ").append(cost(p, toInts(o2))).append("\n");
        out.append("best of all 5040 orders: ").append(bestOfAll(p)).append("\n");

        int tests = 500, same = 0;
        for (int k = 0; k < tests; k++) {
            int n = rnd(1, 7);
            int[][] r = new int[n][];
            for (int j = 0; j < n; j++) { int t = rnd(1, 9); r[j] = new int[]{t, rnd(1, 9)}; }
            if (cost(r, byRatio(r)) == bestOfAll(r)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}
