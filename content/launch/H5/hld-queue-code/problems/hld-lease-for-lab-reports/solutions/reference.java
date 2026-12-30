import java.io.*;
import java.util.*;

/** What a take returns: the report's name, and a number of your choice that the program gives back. */
record Lent(String name, long receipt) {}

class LeaseQueue {
    private static class Report {
        final String name;
        int freeFrom;   // the time from which it may be lent
        long latest;    // the number of its latest take, 0 before the first

        Report(String name, int freeFrom) {
            this.name = name;
            this.freeFrom = freeFrom;
        }
    }

    private final int lease;
    private final List<Report> line = new ArrayList<>(); // in the order they were added
    private long takes = 0;

    LeaseQueue(int lease) {
        this.lease = lease;
    }

    void add(int now, String name) {
        line.add(new Report(name, now));
    }

    Lent take(int now) {
        for (Report report : line) {
            if (report.freeFrom <= now) {
                report.latest = ++takes;
                report.freeFrom = now + lease;
                return new Lent(report.name, takes);
            }
        }
        return null;
    }

    /** The report this receipt still holds, or null when the receipt is good no more. */
    private Report heldBy(int now, long receipt) {
        for (Report report : line) {
            if (report.latest == receipt) return now < report.freeFrom ? report : null;
        }
        return null;
    }

    boolean ack(int now, long receipt) {
        Report report = heldBy(now, receipt);
        return report != null && line.remove(report);
    }

    boolean extend(int now, long receipt) {
        Report report = heldBy(now, receipt);
        if (report == null) return false;
        report.freeFrom = now + lease;
        return true;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        LeaseQueue queue = new LeaseQueue(Integer.parseInt(in.readLine().trim()));
        Map<String, Long> receipts = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            String x = w[2];
            if (w[0].equals("add")) {
                queue.add(now, x);
            } else if (w[0].equals("take")) {
                Lent lent = queue.take(now);
                if (lent != null) receipts.put(x, lent.receipt());
                out.append(x).append(" ").append(lent == null ? "nothing" : lent.name()).append("\n");
            } else if (w[0].equals("crash")) {
                receipts.remove(x);
            } else if (receipts.containsKey(x)) {
                long receipt = receipts.get(x);
                boolean good = w[0].equals("ack") ? queue.ack(now, receipt) : queue.extend(now, receipt);
                out.append(x).append(good ? " yes\n" : " no\n");
            }
        }
        System.out.print(out);
    }
}
