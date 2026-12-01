import java.util.*;

// Worked example 4: a coder starts at some rating and may solve at most k tasks.
// Task i opens only when the rating is at least need[i], and solving it adds gain[i].
// Sort by need (to open tasks in order), heap by gain (to pick the best open task).
public class Main {
    static long seed = 8;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static StringBuilder out = new StringBuilder();

    static long greedyRating(long rating, int k, long[][] task0, boolean show) {  // {need, gain}
        long[][] task = task0.clone();
        Arrays.sort(task, Comparator.comparingLong((long[] x) -> x[0]).thenComparingLong(x -> x[1]));
        PriorityQueue<Long> open = new PriorityQueue<>(Collections.reverseOrder());  // gains of the tasks we may solve now
        int next = 0;
        for (int step = 1; step <= k; step++) {
            while (next < task.length && task[next][0] <= rating) open.add(task[next++][1]);
            if (open.isEmpty()) break;  // nothing is open: stop early
            int size = open.size();
            long g = open.poll();
            rating += g;
            if (show) out.append("step ").append(step).append(": ").append(size).append(" open, take +").append(g).append(", rating ").append(rating).append("\n");
        }
        return rating;
    }

    // Brute force: try every order of every choice, up to k tasks.
    static long brute(long rating, int k, long[][] task, boolean[] used) {
        long best = rating;
        if (k == 0) return best;
        for (int i = 0; i < task.length; i++)
            if (!used[i] && task[i][0] <= rating) {
                used[i] = true;
                best = Math.max(best, brute(rating + task[i][1], k - 1, task, used));
                used[i] = false;
            }
        return best;
    }

    public static void main(String[] args) {
        long[][] task = {{0, 5}, {12, 20}, {15, 4}, {10, 3}, {30, 50}, {16, 9}, {35, 1}};
        long r = greedyRating(10, 3, task, true);
        out.append("final rating: ").append(r).append("\n");

        int tests = 2000, same = 0;
        for (int t = 0; t < tests; t++) {
            int n = rnd(1, 7), k = rnd(1, 4);
            long start = rnd(0, 10);
            long[][] s = new long[n][];
            for (int i = 0; i < n; i++) { long need = rnd(0, 25); s[i] = new long[]{need, rnd(1, 10)}; }
            if (greedyRating(start, k, s, false) == brute(start, k, s, new boolean[n])) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}
