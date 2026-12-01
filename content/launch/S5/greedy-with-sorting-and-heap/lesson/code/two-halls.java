import java.util.*;

// 2n students sit an exam in hall A or hall B, exactly n in each.
// Student i pays a[i] to reach A and b[i] to reach B. Minimise the total.
// Key: a - b, "how much I save by going to A". Sort by it; the first n go to A.
public class Main {
    static long seed = 404;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static long greedySplit(int[][] s0) {  // {a, b}
        int[][] s = s0.clone();
        Arrays.sort(s, Comparator.comparingLong(x -> (long) x[0] - x[1]));  // the (a - b) key, in long
        long total = 0;
        int n = s.length / 2;
        for (int i = 0; i < 2 * n; i++) total += i < n ? s[i][0] : s[i][1];
        return total;
    }

    static long bruteSplit(int[][] s) {
        int m = s.length;
        long best = Long.MAX_VALUE;
        for (int mask = 0; mask < (1 << m); mask++) {
            if (Integer.bitCount(mask) != m / 2) continue;
            long total = 0;
            for (int i = 0; i < m; i++) total += (mask >> i & 1) == 1 ? s[i][0] : s[i][1];
            best = Math.min(best, total);
        }
        return best;
    }

    public static void main(String[] args) {
        int[][] s = {{30, 50}, {70, 40}, {35, 5}, {20, 60}, {80, 30}, {55, 50}};
        Integer[] idx = new Integer[s.length];
        for (int i = 0; i < idx.length; i++) idx[i] = i;
        Arrays.sort(idx, Comparator.comparingLong(i -> (long) s[i][0] - s[i][1]));
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < idx.length; k++) {
            int i = idx[k];
            out.append("S").append(i + 1).append(" a ").append(s[i][0]).append(" b ").append(s[i][1])
               .append(" key ").append(s[i][0] - s[i][1]).append(" -> hall ").append(k < idx.length / 2 ? 'A' : 'B').append("\n");
        }
        out.append("greedy total: ").append(greedySplit(s)).append(", best of all splits: ").append(bruteSplit(s)).append("\n");

        int[][] byA = s.clone();  // a wrong key: the smallest a goes to A
        Arrays.sort(byA, Comparator.comparingInt(x -> x[0]));
        long wrong = 0;
        for (int i = 0; i < 6; i++) wrong += i < 3 ? byA[i][0] : byA[i][1];
        out.append("sorting by a alone: ").append(wrong).append("\n");

        int tests = 2000, same = 0;
        for (int k = 0; k < tests; k++) {
            int m = 2 * rnd(1, 6);
            int[][] r = new int[m][];
            for (int j = 0; j < m; j++) { int a = rnd(1, 99); r[j] = new int[]{a, rnd(1, 99)}; }
            if (greedySplit(r) == bruteSplit(r)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}
