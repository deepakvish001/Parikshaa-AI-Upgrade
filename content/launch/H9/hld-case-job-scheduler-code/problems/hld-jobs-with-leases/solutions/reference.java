import java.io.*;
import java.util.*;

/** One job of the list; after holds the names of jobs that come earlier in it. */
record Job(String name, int at, int every, List<String> after) {}

/** What claim gives a worker. */
record Claim(String name, int number) {}

class Scheduler {
    private static class State {
        final Job job;
        final List<State> after = new ArrayList<>();
        int due, done = 0, used = 0;
        int live = 0; // the number of the last claim not answered, or 0
        int from = 0; // no claim before this time

        State(Job job) {
            this.job = job;
            due = job.at();
        }
    }

    private final int lease, pause, tries;
    private final Map<String, State> states = new LinkedHashMap<>(); // in the order of the list
    private final List<State> owner = new ArrayList<>(); // claim n is at n - 1

    Scheduler(List<Job> jobs, int lease, int pause, int tries) {
        this.lease = lease;
        this.pause = pause;
        this.tries = tries;
        for (Job job : jobs) {
            State state = new State(job);
            for (String other : job.after()) state.after.add(states.get(other));
            states.put(job.name(), state);
        }
    }

    private boolean canStart(State s, int now) {
        if (s.done > 0 && s.job.every() == 0) return false;
        if (s.due > now || s.from > now || s.used >= tries) return false;
        return s.after.stream().allMatch(other -> other.done > s.done);
    }

    /** The job to work on, or null when no job can start. */
    Claim claim(int now) {
        State best = null;
        for (State s : states.values()) if (canStart(s, now) && (best == null || s.due < best.due)) best = s;
        if (best == null) return null;
        owner.add(best);
        best.used++;
        best.live = owner.size();
        best.from = now + lease;
        return new Claim(best.job.name(), best.live);
    }

    String finish(int now, int number, boolean ok) {
        State s = owner.get(number - 1);
        if (s.live != number || now >= s.from) return "late";
        s.live = 0;
        if (ok) {
            s.done++;
            s.due += s.job.every();
            s.used = s.from = 0;
            return "done";
        }
        s.from = now + pause;
        return s.used < tries ? "retry" : "stopped";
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
