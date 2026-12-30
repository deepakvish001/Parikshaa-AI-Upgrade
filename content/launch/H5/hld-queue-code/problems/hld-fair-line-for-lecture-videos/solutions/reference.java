import java.io.*;
import java.util.*;

/** A video and the customer it belongs to. */
record Job(String customer, String video) {}

class FairLine {
    private final int cap;
    private final List<String> circle = new LinkedList<>(); // customers with a video waiting, the next turn first
    private final Map<String, Deque<String>> queues = new HashMap<>();
    private final Map<String, Integer> running = new HashMap<>();

    FairLine(int cap) {
        this.cap = cap;
    }

    /** The customer's queue, for a video that comes in: only an empty queue brings the customer into the circle. */
    private Deque<String> join(String customer) {
        Deque<String> queue = queues.computeIfAbsent(customer, c -> new ArrayDeque<>());
        if (queue.isEmpty()) circle.add(customer);
        return queue;
    }

    void add(String customer, String video) {
        join(customer).addLast(video);
    }

    Job take() {
        Iterator<String> turn = circle.iterator();
        while (turn.hasNext()) {
            String customer = turn.next();
            if (running.getOrDefault(customer, 0) >= cap) continue;
            turn.remove();
            running.merge(customer, 1, Integer::sum);
            Deque<String> queue = queues.get(customer);
            String video = queue.removeFirst();
            if (!queue.isEmpty()) circle.add(customer);
            return new Job(customer, video);
        }
        return null;
    }

    void done(String customer, String video) {
        running.merge(customer, -1, Integer::sum);
    }

    void crash(String customer, String video) {
        running.merge(customer, -1, Integer::sum);
        join(customer).addFirst(video);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        FairLine line = new FairLine(Integer.parseInt(in.readLine().trim()));
        Map<String, Job> given = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("add")) {
                line.add(w[1], w[2]);
            } else if (w[0].equals("take")) {
                Job job = line.take();
                if (job != null) given.put(w[1], job);
                out.append(w[1]).append(job == null ? " nothing" : " " + job.customer() + " " + job.video()).append("\n");
            } else if (given.containsKey(w[1])) {
                Job job = given.remove(w[1]);
                if (w[0].equals("done")) line.done(job.customer(), job.video());
                else line.crash(job.customer(), job.video());
            }
        }
        System.out.print(out);
    }
}
