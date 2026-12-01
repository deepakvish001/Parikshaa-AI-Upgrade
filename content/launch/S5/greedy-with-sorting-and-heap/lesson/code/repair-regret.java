import java.util.*;

// Worked example 2: a phone repair shop opens at hour 0 and fixes one phone at a
// time. Repair i takes t hours and must be done by hour d. Do as many as possible.
// Regret greedy: take every repair in deadline order. If the clock passes the
// deadline, undo the longest repair taken so far (a max-heap gives it).
public class Main {
    static long seed = 77;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static void sortRepairs(int[][] rep) {
        Arrays.sort(rep, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
    }

    static int greedyCount(int[][] rep) {  // {deadline, hours}
        sortRepairs(rep);
        PriorityQueue<Integer> taken = new PriorityQueue<>(Collections.reverseOrder());  // max-heap of hours
        long clock = 0;
        for (int[] r : rep) {
            taken.add(r[1]);
            clock += r[1];
            if (clock > r[0]) clock -= taken.poll();
        }
        return taken.size();
    }

    // Brute force: a set of repairs fits if, done in deadline order, each one ends in time.
    static int bruteCount(int[][] rep) {
        sortRepairs(rep);
        int n = rep.length, best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            long clock = 0;
            boolean ok = true;
            for (int i = 0; i < n; i++)
                if ((mask >> i & 1) == 1) {
                    clock += rep[i][1];
                    if (clock > rep[i][0]) ok = false;
                }
            if (ok) best = Math.max(best, Integer.bitCount(mask));
        }
        return best;
    }

    public static void main(String[] args) {
        // {deadline, hours}, already in deadline order; names R1..R7
        int[][] rep = {{5, 5}, {6, 2}, {8, 3}, {9, 4}, {10, 1}, {12, 3}, {13, 2}};
        // (hours, repair number), the largest first, like a C++ pair max-heap
        PriorityQueue<int[]> taken = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(y[0], x[0]) : Integer.compare(y[1], x[1]));
        long clock = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < rep.length; i++) {
            int d = rep[i][0], t = rep[i][1];
            taken.add(new int[]{t, i + 1});
            clock += t;
            out.append("R").append(i + 1).append(" (").append(t).append(" h, by hour ").append(d).append("): clock ").append(clock);
            if (clock > d) {
                int[] top = taken.poll();
                clock -= top[0];
                out.append(" > ").append(d).append(", undo R").append(top[1]).append(" (").append(top[0]).append(" h), clock ").append(clock);
            }
            out.append(", taken ").append(taken.size()).append("\n");
        }
        out.append("most repairs: ").append(taken.size()).append("\n");

        int tests = 3000, same = 0;
        for (int k = 0; k < tests; k++) {
            int n = rnd(1, 10);
            int[][] r = new int[n][];
            for (int j = 0; j < n; j++) { int d = rnd(1, 20); r[j] = new int[]{d, rnd(1, 8)}; }
            if (greedyCount(r) == bruteCount(r)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}
