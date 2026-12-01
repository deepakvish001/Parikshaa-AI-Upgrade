import java.util.*;

public class Main {
    // One printer, many jobs. The printer prints 1 page per second.
    // A job prints at most 3 pages in one turn. If pages are left, it goes to the back of the line.
    // Rule for ties: jobs that arrived during a turn join the line BEFORE the job that just printed.
    static class Job {
        String name; int arrive, pages, left, finish;
        Job(String name, int arrive, int pages) { this.name = name; this.arrive = arrive; this.pages = pages; left = pages; }
    }

    static Job[] jobs = {new Job("A", 0, 5), new Job("B", 1, 2), new Job("C", 2, 4), new Job("D", 9, 1), new Job("E", 20, 2)};
    static Queue<Integer> line = new ArrayDeque<>();   // indices into jobs, in waiting order
    static int t = 0, next = 0;

    static void admit() {                              // everyone who has arrived by time t joins the line
        while (next < jobs.length && jobs[next].arrive <= t) line.offer(next++);
    }

    public static void main(String[] args) {
        final int SLICE = 3;
        int n = jobs.length, done = 0;
        admit();
        while (done < n) {
            if (line.isEmpty()) {                      // printer idle: jump to the next arrival
                System.out.println("t=" + t + " idle until " + jobs[next].arrive);
                t = jobs[next].arrive;
                admit();
                continue;
            }
            int i = line.poll();
            int p = Math.min(SLICE, jobs[i].left);
            StringBuilder s = new StringBuilder("t=" + t + ".." + (t + p) + " " + jobs[i].name + " prints " + p);
            t += p;
            jobs[i].left -= p;
            admit();                                   // new arrivals first
            if (jobs[i].left > 0) {
                line.offer(i);                         // then the unfinished job goes to the back
                s.append(", ").append(jobs[i].left).append(" left");
            } else {
                jobs[i].finish = t;
                done++;
                s.append(", done");
            }
            System.out.println(s);
        }
        for (Job j : jobs)
            System.out.println(j.name + ": arrived " + j.arrive + ", finished " + j.finish
                + ", waited " + (j.finish - j.arrive - j.pages));
    }
}
