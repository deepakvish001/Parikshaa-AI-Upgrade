import java.util.*;

public class Main {
    // Mixed example 1: give every job to one of k ovens so that the busiest oven
    // finishes as early as possible. n is at most 12, so we may try the choices.

    static int[] jobs;
    static int[] loadOf;
    static int best;
    static long calls;

    static void place(int i, int curMax) {
        calls++;
        if (curMax >= best) return;               // prune: already no better than the best
        if (i == jobs.length) { best = curMax; return; }
        for (int o = 0; o < loadOf.length; o++) {
            boolean seen = false;                 // prune: two ovens with the same load are the same choice
            for (int p = 0; p < o; p++) if (loadOf[p] == loadOf[o]) seen = true;
            if (seen) continue;
            loadOf[o] += jobs[i];
            place(i + 1, Math.max(curMax, loadOf[o]));
            loadOf[o] -= jobs[i];                 // undo the choice
        }
    }

    static int greedy(int[] js, int k) {
        // Biggest job first, always to the oven that is free first.
        PriorityQueue<Integer> pq = new PriorityQueue<>();   // Java's PriorityQueue is a min-heap already
        for (int o = 0; o < k; o++) pq.add(0);
        int worst = 0;
        for (int x : js) {
            int t = pq.poll();
            pq.add(t + x);
            worst = Math.max(worst, t + x);
        }
        return worst;
    }

    static void solve(int[] js, int k) {
        Integer[] boxed = new Integer[js.length];
        for (int i = 0; i < js.length; i++) boxed[i] = js[i];
        Arrays.sort(boxed, Collections.reverseOrder());   // big jobs first: bad branches die early
        jobs = new int[js.length];
        for (int i = 0; i < js.length; i++) jobs[i] = boxed[i];
        loadOf = new int[k];
        calls = 0;
        int g = greedy(jobs, k);
        best = g + 1;                             // the greedy answer is a ready upper bound
        place(0, 0);
        StringBuilder sb = new StringBuilder("jobs");
        for (int x : jobs) sb.append(" ").append(x);
        sb.append(" on ").append(k).append(" ovens: greedy ").append(g)
          .append(", best ").append(best).append(", calls ").append(calls);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        solve(new int[]{3, 3, 2, 2, 2}, 2);
        solve(new int[]{8, 7, 6, 5, 4, 3, 2, 1}, 3);
        solve(new int[]{10, 10, 9, 8, 7, 6, 5, 4, 3, 2, 2, 1}, 4);
    }
}
