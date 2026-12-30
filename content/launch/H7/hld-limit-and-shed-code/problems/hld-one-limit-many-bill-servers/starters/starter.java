import java.io.*;
import java.util.*;

/** What one server said in a sync: `said` is what its `report` returned. */
record Report(int number, long[] said) {}

class Server {
    Server(int number, int n, int limit, int window) {
        // TODO: the settings, and what this server knows
    }

    boolean allow(int now) {
        return true;
    }

    long[] report(int now) {
        return new long[0];
    }

    void learn(int now, List<Report> reports) {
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
