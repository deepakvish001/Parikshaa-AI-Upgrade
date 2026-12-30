import java.io.*;
import java.util.*;

/** A video and the customer it belongs to. */
record Job(String customer, String video) {}

class FairLine {
    FairLine(int cap) {
        // TODO: what do you keep for each customer, and what for the circle?
    }

    void add(String customer, String video) {
    }

    Job take() {
        return null;
    }

    void done(String customer, String video) {
    }

    void crash(String customer, String video) {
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
