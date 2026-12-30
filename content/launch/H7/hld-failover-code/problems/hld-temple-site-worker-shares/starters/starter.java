import java.io.*;
import java.util.*;

record Service(int keep, int most, int line) {}

class Workers {
    Workers(int total, Map<String, Service> services) {
        // TODO: the settings, who runs and who waits
    }

    String arrive(String page, String service) {
        return "run";
    }

    String finish(String page) {
        return null;
    }

    void leave(String page) {
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] first = in.readLine().split(" ");
        int s = Integer.parseInt(first[1]);
        Map<String, Service> services = new LinkedHashMap<>();
        for (int i = 0; i < s; i++) {
            String[] w = in.readLine().split(" ");
            services.put(w[0], new Service(Integer.parseInt(w[1]), Integer.parseInt(w[2]), Integer.parseInt(w[3])));
        }
        Workers workers = new Workers(Integer.parseInt(first[0]), services);
        Map<String, String> status = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1 + s; i < q; i++) {
            String[] w = in.readLine().split(" ");
            String page = w[1];
            if (w[0].equals("new")) {
                status.put(page, workers.arrive(page, w[2]));
                out.append(page + " " + status.get(page) + "\n");
            } else if (status.get(page).equals("wait")) {
                workers.leave(page);
                out.append(page + " left\n");
            } else if (status.get(page).equals("run")) {
                String next = workers.finish(page);
                if (next != null) status.put(next, "run");
                out.append(page + " done" + (next == null ? "" : " " + next) + "\n");
            }
        }
        System.out.print(out);
    }
}
