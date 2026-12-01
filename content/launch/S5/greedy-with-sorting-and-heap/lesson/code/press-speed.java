import java.util.*;

// A print press does one job at a time, from minute 0. Job i has w pages and must
// end by minute d. At speed s (pages per minute) it takes ceil(w / s) minutes.
// Find the smallest whole speed that meets every deadline.
// Greedy check: earliest deadline first. Binary search: a faster press never hurts.
public class Main {
    static long seed = 123;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static StringBuilder out = new StringBuilder();

    // jobs sorted by deadline; returns -1 if all end in time, else the first late job
    static int firstLate(long[][] job, long s) {  // {deadline, pages}
        long clock = 0;
        for (int i = 0; i < job.length; i++) {
            clock += (job[i][1] + s - 1) / s;  // ceil(w / s) without floating point
            if (clock > job[i][0]) return i;
        }
        return -1;
    }

    static void sortJobs(long[][] job) {
        Arrays.sort(job, (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
    }

    static long smallestSpeed(long[][] job0, boolean show) {
        long[][] job = job0.clone();
        sortJobs(job);
        long lo = 1, hi = 0;
        for (long[] j : job) hi = Math.max(hi, j[1]);
        if (firstLate(job, hi) != -1) return -1;  // even 1 minute per job is too slow
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int late = firstLate(job, mid);
            if (show) {
                out.append("try speed ").append(mid).append(": ");
                if (late == -1) out.append("all on time\n");
                else out.append("the job due at minute ").append(job[late][0]).append(" is late\n");
            }
            if (late == -1) hi = mid; else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) {
        long[][] job = {{9, 90}, {4, 40}, {15, 120}, {10, 30}, {17, 60}};  // {deadline, pages}
        long ans = smallestSpeed(job, true);
        out.append("smallest speed: ").append(ans).append("\n");

        int tests = 1000, same = 0;
        for (int t = 0; t < tests; t++) {
            int n = rnd(1, 6);
            long[][] r = new long[n][];
            for (int i = 0; i < n; i++) { long d = rnd(1, 30); r[i] = new long[]{d, rnd(1, 60)}; }
            long slow = -1;  // try every speed from 1 up
            long[][] sorted = r.clone();
            sortJobs(sorted);
            for (long s = 1; s <= 60; s++)
                if (firstLate(sorted, s) == -1) { slow = s; break; }
            if (smallestSpeed(r, false) == slow) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match a linear scan\n");
        System.out.print(out);
    }
}
