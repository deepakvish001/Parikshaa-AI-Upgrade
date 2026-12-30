import java.io.*;
import java.util.*;

/** What a take returns: the report's name, and a number of your choice that the program gives back. */
record Lent(String name, long receipt) {}

class LeaseQueue {
    LeaseQueue(int lease) {
        // TODO: keep the lease, and what you need for each report
    }

    void add(int now, String name) {
    }

    Lent take(int now) {
        return null;
    }

    boolean ack(int now, long receipt) {
        return false;
    }

    boolean extend(int now, long receipt) {
        return false;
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
