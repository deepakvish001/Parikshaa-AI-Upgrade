import java.io.*;
import java.util.*;

record Service(int keep, int most, int line) {}

class Workers {
    private final int total;
    private final Map<String, Service> services;
    private final Map<String, Integer> count = new HashMap<>();       // service -> its running pages
    private final Map<String, String> running = new HashMap<>();       // page -> service
    private final Map<String, String> waiting = new LinkedHashMap<>(); // page -> service, in order of arrival

    Workers(int total, Map<String, Service> services) {
        this.total = total;
        this.services = services;
        for (String name : services.keySet()) count.put(name, 0);
    }

    private boolean mayStart(String service) {
        if (count.get(service) >= services.get(service).most()) return false;
        int claimed = 0;
        for (String name : services.keySet()) {
            int pages = count.get(name) + (name.equals(service) ? 1 : 0);
            claimed += Math.max(pages, services.get(name).keep());
        }
        return claimed <= total;
    }

    private void start(String page, String service) {
        running.put(page, service);
        count.merge(service, 1, Integer::sum);
    }

    String arrive(String page, String service) {
        if (mayStart(service)) {
            start(page, service);
            return "run";
        }
        if (Collections.frequency(waiting.values(), service) >= services.get(service).line()) return "refused";
        waiting.put(page, service);
        return "wait";
    }

    String finish(String page) {
        count.merge(running.remove(page), -1, Integer::sum);
        Set<String> open = new HashSet<>();
        for (String name : services.keySet()) if (mayStart(name)) open.add(name);
        for (Map.Entry<String, String> other : waiting.entrySet()) {
            String next = other.getKey(), service = other.getValue();
            if (!open.contains(service)) continue;
            waiting.remove(next);
            start(next, service);
            return next;
        }
        return null;
    }

    void leave(String page) {
        waiting.remove(page);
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
