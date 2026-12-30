import java.io.*;
import java.util.*;

/** One job of the list; after holds the names of jobs that come earlier in it. */
record Job(String name, int at, int every, List<String> after) {}

/** What claim gives a worker. */
record Claim(String name, int number) {}

class Scheduler {
    Scheduler(List<Job> jobs, int lease, int pause, int tries) {
        // TODO: the settings and a record for each job
    }

    /** The job to work on, or null when no job can start. */
    Claim claim(int now) {
        return null;
    }

    String finish(int now, int number, boolean ok) {
        return "late";
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        List<Job> jobs = new ArrayList<>();
        Scheduler scheduler = null;
        Map<String, Integer> held = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("job")) {
                jobs.add(new Job(w[1], num(w[2]), num(w[3]), w[4].equals("-") ? List.of() : List.of(w[4].split(","))));
                continue;
            }
            if (scheduler == null) scheduler = new Scheduler(jobs, num(s[0]), num(s[1]), num(s[2]));
            int now = num(w[1]);
            String worker = w[2];
            Integer number = held.remove(worker);
            out.append(worker).append(" ");
            if (w[0].equals("claim")) {
                Claim got = scheduler.claim(now);
                if (got != null) held.put(worker, got.number());
                out.append(got == null ? "none" : got.name() + " " + got.number());
            } else {
                out.append(number == null ? "nothing" : scheduler.finish(now, number, w[0].equals("ok")));
            }
            out.append("\n");
        }
        System.out.print(out);
    }
}
