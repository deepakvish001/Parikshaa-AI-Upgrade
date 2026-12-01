import java.util.*;

public class Main {
    // Worked example 4: one printer, 1 page per minute. When it is free, it takes
    // the waiting job with the fewest pages (tie: earlier arrival, then smaller id).
    // An event loop: jump the clock, let every arrived job in, take the best one.
    public static void main(String[] args) {
        int[][] job = {{0, 8}, {1, 4}, {2, 9}, {3, 5}, {12, 2}, {12, 2}, {34, 3}};  // {arrival, pages}, sorted by arrival
        int n = job.length, next = 0;
        long now = 0, totalWait = 0;
        PriorityQueue<int[]> ready = new PriorityQueue<>((a, b) ->  // {pages, arrival, id}
            a[0] != b[0] ? Integer.compare(a[0], b[0])
          : a[1] != b[1] ? Integer.compare(a[1], b[1])
          : Integer.compare(a[2], b[2]));
        StringBuilder out = new StringBuilder();
        while (next < n || !ready.isEmpty()) {
            if (ready.isEmpty() && job[next][0] > now) {
                out.append("idle from ").append(now).append(" to ").append(job[next][0]).append("\n");
                now = job[next][0];  // nothing to print: jump to the next arrival
            }
            while (next < n && job[next][0] <= now) { ready.offer(new int[]{job[next][1], job[next][0], next}); next++; }
            int[] t = ready.poll();
            int pages = t[0], arr = t[1], id = t[2];
            long wait = now - arr;
            totalWait += wait;
            out.append("minute ").append(now).append(": job ").append(id).append(" (").append(pages).append(" pages), waited ")
               .append(wait).append(", done at ").append(now + pages).append("\n");
            now += pages;
        }
        out.append("total wait: ").append(totalWait).append(" minutes\n");
        System.out.print(out);
    }
}
