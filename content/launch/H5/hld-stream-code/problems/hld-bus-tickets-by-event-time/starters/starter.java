import java.io.*;
import java.util.*;

/** The count of one route in one final window. */
record FinalCount(int start, int route, int count) {}

class Tickets {
    Tickets(int feeds, int size, int late) {
        // TODO: what do you keep for each feed, and for each window?
    }

    boolean add(int feed, int route, int time) {
        return true;
    }

    void close(int feed) {
    }

    /** The method final of the statement. */
    List<FinalCount> finals() {
        return List.of();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Tickets tickets = new Tickets(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int feed = Integer.parseInt(w[1]);
            if (w[0].equals("close")) tickets.close(feed);
            else if (!tickets.add(feed, Integer.parseInt(w[2]), Integer.parseInt(w[3]))) out.append(i).append(" late\n");
            for (FinalCount f : tickets.finals())
                out.append(i + " final " + f.start() + " " + f.route() + " " + f.count() + "\n");
        }
        System.out.print(out);
    }
}
