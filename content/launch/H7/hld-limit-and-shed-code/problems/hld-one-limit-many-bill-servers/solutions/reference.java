import java.io.*;
import java.util.*;

/** What one server said in a sync: `said` is what its `report` returned. */
record Report(int number, long[] said) {}

class Server {
    private final int number, window, first;
    private int begun = -1;
    private long passes, came;

    Server(int number, int n, int limit, int window) {
        this.number = number;
        this.window = window;
        first = limit / n + (number < limit % n ? 1 : 0);
    }

    /** Every method comes here first: a new window starts with new passes and no payments. */
    private void turn(int now) {
        if (now / window == begun) return;
        begun = now / window;
        passes = first;
        came = 0;
    }

    boolean allow(int now) {
        turn(now);
        came++;
        if (passes == 0) return false;
        passes--;
        return true;
    }

    /** Its passes and its need. */
    long[] report(int now) {
        turn(now);
        return new long[] {passes, 1 + came};
    }

    void learn(int now, List<Report> reports) {
        long pool = 0, total = 0;
        for (Report r : reports) {
            pool += r.said()[0];
            total += r.said()[1];
        }
        long over = pool;
        for (Report r : reports) over -= pool * r.said()[1] / total;
        for (int i = 0; i < reports.size(); i++) {
            Report r = reports.get(i);
            if (r.number() == number) passes = pool * r.said()[1] / total + (i < over ? 1 : 0);
        }
        came = 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int n = Integer.parseInt(s[0]);
        Server[] servers = new Server[n];
        for (int i = 0; i < n; i++) servers[i] = new Server(i, n, Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("pay")) {
                boolean sent = servers[Integer.parseInt(w[2])].allow(now);
                out.append(w[2]).append(sent ? " sent\n" : " refused\n");
                continue;
            }
            List<Report> reports = new ArrayList<>();
            for (int k = 2; k < w.length; k++) {
                int number = Integer.parseInt(w[k]);
                reports.add(new Report(number, servers[number].report(now)));
            }
            for (Report r : reports) servers[r.number()].learn(now, new ArrayList<>(reports));
        }
        System.out.print(out);
    }
}
