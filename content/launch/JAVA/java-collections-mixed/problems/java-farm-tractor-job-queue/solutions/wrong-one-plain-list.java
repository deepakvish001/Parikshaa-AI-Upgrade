import java.io.*;
import java.util.*;

public class Main {
    static class Job {
        final String name;
        final int priority;
        final int number;

        Job(String name, int priority, int number) {
            this.name = name;
            this.priority = priority;
            this.number = number;
        }
    }

    static class Dispatcher {
        private final Map<String, Job> waiting = new HashMap<>();
        private final TreeSet<Job> order = new TreeSet<>((a, b) ->
                a.priority != b.priority ? Integer.compare(b.priority, a.priority) : Integer.compare(a.number, b.number));
        private final List<String> finished = new ArrayList<>();
        private int added = 0;

        boolean add(String name, int priority) {
            for (Job other : order) if (other.name.equals(name)) return false;
            put(new Job(name, priority, ++added));
            return true;
        }

        private void put(Job job) {
            waiting.put(job.name, job);
            order.add(job);
        }

        boolean cancel(String name) {
            Job job = waiting.remove(name);
            if (job == null) return false;
            order.remove(job);
            return true;
        }

        boolean change(String name, int priority) {
            Job job = waiting.get(name);
            if (job == null) return false;
            order.remove(job);
            put(new Job(name, priority, job.number));
            return true;
        }

        String run() {
            Job job = order.pollFirst();
            if (job == null) return null;
            waiting.remove(job.name);
            finished.add(job.name);
            return job.name;
        }

        List<String> done() {
            return Collections.unmodifiableList(finished);
        }
    }

    static String yes(boolean b) {
        return b ? "yes" : "no";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Dispatcher d = new Dispatcher();
        List<String> done = d.done();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                out.append(yes(d.add(name, in.nextInt())));
            } else if (op.equals("change")) {
                String name = in.next();
                out.append(yes(d.change(name, in.nextInt())));
            } else if (op.equals("cancel")) out.append(yes(d.cancel(in.next())));
            else if (op.equals("run")) {
                String name = d.run();
                out.append(name == null ? "idle" : name);
            } else if (op.equals("done")) {
                int i = in.nextInt();
                out.append(done.size()).append(' ').append(i <= done.size() ? done.get(i - 1) : "-");
            } else {
                try {
                    done.add("zzz");
                    out.append("changed");
                } catch (UnsupportedOperationException e) {
                    out.append("refused");
                }
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
