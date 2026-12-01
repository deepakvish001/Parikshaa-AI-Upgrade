import java.util.*;

// When greedy fails: jobs now take t hours (not 1), with a deadline and a profit.
// The tempting greedy: deadline order, and when the clock is late, drop the job
// with the smallest profit. A brute force shows that it is wrong.
public class Main {
    static long seed = 1;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static void sortJobs(int[][] job) {
        Arrays.sort(job, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0])
                : x[1] != y[1] ? Integer.compare(x[1], y[1]) : Integer.compare(x[2], y[2]));
    }

    static long greedy(int[][] job0) {  // {deadline, hours, profit}
        int[][] job = job0.clone();
        sortJobs(job);
        // {profit, hours}, smallest first
        PriorityQueue<int[]> kept = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        long clock = 0, total = 0;
        for (int[] j : job) {
            kept.add(new int[]{j[2], j[1]});
            clock += j[1];
            total += j[2];
            while (clock > j[0]) {
                int[] top = kept.poll();
                clock -= top[1];
                total -= top[0];
            }
        }
        return total;
    }

    static long brute(int[][] job0) {
        int[][] job = job0.clone();
        sortJobs(job);
        int n = job.length;
        long best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            long clock = 0, total = 0;
            boolean ok = true;
            for (int i = 0; i < n; i++)
                if ((mask >> i & 1) == 1) {
                    clock += job[i][1];
                    total += job[i][2];
                    if (clock > job[i][0]) ok = false;
                }
            if (ok) best = Math.max(best, total);
        }
        return best;
    }

    static int[][] randomJobs(int maxD, boolean unit) {
        int n = rnd(1, 8);
        int[][] r = new int[n][];
        for (int i = 0; i < n; i++) {
            int d = rnd(1, maxD);
            int t = unit ? 1 : rnd(1, 5);
            r[i] = new int[]{d, t, rnd(1, 20)};
        }
        return r;
    }

    public static void main(String[] args) {
        int[][] small = {{2, 2, 3}, {2, 1, 2}, {2, 1, 2}};  // {deadline, hours, profit}
        StringBuilder out = new StringBuilder("3 jobs, all due by hour 2: (2 h, 3), (1 h, 2), (1 h, 2)\n");
        out.append("greedy: ").append(greedy(small)).append(", brute force: ").append(brute(small)).append("\n");

        int tests = 2000, wrong = 0;
        for (int k = 0; k < tests; k++) {
            int[][] r = randomJobs(12, false);
            if (greedy(r) != brute(r)) wrong++;
        }
        out.append("random tests: greedy is wrong in ").append(wrong).append(" of ").append(tests).append("\n");

        int unitWrong = 0;  // the same greedy with every job 1 hour long
        for (int k = 0; k < tests; k++) {
            int[][] r = randomJobs(6, true);
            if (greedy(r) != brute(r)) unitWrong++;
        }
        out.append("with 1-hour jobs: wrong in ").append(unitWrong).append(" of ").append(tests).append("\n");
        System.out.print(out);
    }
}
