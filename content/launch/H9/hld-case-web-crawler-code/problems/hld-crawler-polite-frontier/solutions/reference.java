import java.io.*;
import java.util.*;

class Frontier {
    private record Page(String url, int priority, int place) {}

    private static final Comparator<Page> BEST = Comparator.comparingInt(Page::priority).reversed().thenComparingInt(Page::place);

    private static class Machine {
        final PriorityQueue<Page> waiting = new PriorityQueue<>(BEST);
        int pause, freeFrom = 0;
        boolean out = false; // one of its pages is being fetched

        Machine(int gap) {
            pause = gap;
        }
    }

    private final int gap, deep, limit;
    private final Map<String, Machine> machineOf = new HashMap<>(); // by site
    private final Collection<Machine> machines;
    private final Map<String, Page> pages = new HashMap<>(); // every url that was ever queued
    private final Map<String, Integer> queued = new HashMap<>(); // site -> its urls queued so far

    Frontier(int gap, int deep, int limit, Map<String, String> machine) {
        this.gap = gap;
        this.deep = deep;
        this.limit = limit;
        Map<String, Machine> byName = new HashMap<>();
        machine.forEach((site, name) -> machineOf.put(site, byName.computeIfAbsent(name, n -> new Machine(gap))));
        machines = byName.values();
    }

    private static String siteOf(String url) {
        return url.substring(0, url.indexOf('/'));
    }

    String add(String url, int priority, int depth) {
        String site = siteOf(url);
        if (depth > deep) return "deep";
        if (pages.containsKey(url)) return "seen";
        if (queued.getOrDefault(site, 0) >= limit) return "full";
        queued.merge(site, 1, Integer::sum);
        Page page = new Page(url, priority, pages.size());
        pages.put(url, page);
        machineOf.get(site).waiting.add(page);
        return "queued";
    }

    String take(int now) {
        Machine best = null;
        for (Machine m : machines) {
            if (m.out || m.freeFrom > now || m.waiting.isEmpty()) continue;
            if (best == null || BEST.compare(m.waiting.peek(), best.waiting.peek()) < 0) best = m;
        }
        if (best == null) return null;
        best.out = true;
        return best.waiting.poll().url;
    }

    void done(int now, String url, boolean ok) {
        Machine m = machineOf.get(siteOf(url));
        m.pause = ok ? gap : Math.min(2 * m.pause, 8 * gap);
        if (!ok) m.waiting.add(pages.get(url));
        m.out = false;
        m.freeFrom = now + m.pause;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        Map<String, String> machine = new LinkedHashMap<>();
        Frontier frontier = null;
        Deque<String> outside = new ArrayDeque<>(); // the pages that are out, the longest first
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("host")) {
                machine.put(w[1], w[2]);
                continue;
            }
            if (frontier == null) frontier = new Frontier(s[0], s[1], s[2], machine);
            if (w[0].equals("add")) {
                out.append(frontier.add(w[1], Integer.parseInt(w[2]), Integer.parseInt(w[3]))).append('\n');
            } else if (w[0].equals("take")) {
                String url = frontier.take(Integer.parseInt(w[1]));
                if (url != null) outside.add(url);
                out.append(url == null ? "-" : url).append('\n');
            } else if (!outside.isEmpty()) {
                frontier.done(Integer.parseInt(w[1]), outside.poll(), w[0].equals("ok"));
            }
        }
        System.out.print(out);
    }
}
