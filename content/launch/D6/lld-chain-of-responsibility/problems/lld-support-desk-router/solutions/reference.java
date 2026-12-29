import java.io.*;
import java.util.*;

class Ticket {
    final String id, topic;
    final int weight;

    Ticket(String id, String topic, int weight) {
        this.id = id;
        this.topic = topic;
        this.weight = weight;
    }
}

interface Clock {
    int hour();
}

interface Desk {
    String name();

    boolean offer(Ticket ticket);

    boolean finish(String id);
}

class Agent implements Desk {
    private final String name;
    private final Set<String> topics;
    private final int from, to, limit;
    private final Clock clock;
    private final Map<String, Integer> open = new HashMap<>();

    Agent(String name, List<String> topics, int from, int to, int limit, Clock clock) {
        this.name = name;
        this.topics = new HashSet<>(topics);
        this.from = from;
        this.to = to;
        this.limit = limit;
        this.clock = clock;
    }

    public String name() { return name; }

    private boolean atWork() {
        int hour = clock.hour();
        return from < to ? from <= hour && hour < to : hour >= from || hour < to;
    }

    public boolean offer(Ticket ticket) {
        if (!topics.contains(ticket.topic) || !atWork() || load() + ticket.weight > limit) return false;
        open.put(ticket.id, ticket.weight);
        return true;
    }

    public boolean finish(String id) { return open.remove(id) != null; }

    int load() {
        int sum = 0;
        for (int weight : open.values()) sum += weight;
        return sum;
    }
}

class Waiting implements Desk {
    private final String name;
    private final Map<String, Ticket> open = new LinkedHashMap<>();

    Waiting(String name) { this.name = name; }

    public String name() { return name; }

    public boolean offer(Ticket ticket) {
        open.put(ticket.id, ticket);
        return true;
    }

    public boolean finish(String id) { return open.remove(id) != null; }

    List<String> ids() { return new ArrayList<>(open.keySet()); }

    List<Ticket> tickets() { return new ArrayList<>(open.values()); }
}

class Router {
    private final Waiting waiting;
    private final List<Desk> desks = new ArrayList<>();
    private final Map<String, Desk> holder = new HashMap<>();

    Router(Waiting waiting) { this.waiting = waiting; }

    void add(Desk desk) { desks.add(desk); }

    private boolean place(Ticket ticket) {
        for (Desk desk : desks) {
            if (desk.offer(ticket)) {
                holder.put(ticket.id, desk);
                return true;
            }
        }
        return false;
    }

    String route(Ticket ticket) {
        if (holder.containsKey(ticket.id)) return "again";
        if (!place(ticket)) {
            waiting.offer(ticket);
            holder.put(ticket.id, waiting);
        }
        return holder.get(ticket.id).name();
    }

    String close(String id) {
        Desk desk = holder.remove(id);
        if (desk == null) return "none";
        desk.finish(id);
        return desk.name();
    }

    List<String> retry() {
        List<String> taken = new ArrayList<>();
        for (Ticket ticket : waiting.tickets()) {
            if (!place(ticket)) continue;
            waiting.finish(ticket.id);
            taken.add(ticket.id);
        }
        return taken;
    }
}

// ---- The program around your classes. ----
class WallClock implements Clock {
    int now = 9;

    public int hour() { return now; }
}

class Robot implements Desk {
    private final String name;
    private final int n;
    private final Set<String> open = new HashSet<>();
    final List<String> offers = new ArrayList<>();

    Robot(String name, int n) {
        this.name = name;
        this.n = n;
    }

    public String name() { return name; }

    public boolean offer(Ticket ticket) {
        offers.add(ticket.id);
        return ticket.weight == 1 && open.size() < n && open.add(ticket.id);
    }

    public boolean finish(String id) { return open.remove(id); }
}

public class Main {
    static String show(List<String> ids) { return ids.isEmpty() ? "-" : String.join(" ", ids); }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        WallClock clock = new WallClock();
        Waiting rest = new Waiting("rest");
        Router router = new Router(rest);
        Map<String, Agent> agents = new HashMap<>();
        Map<String, Robot> robots = new HashMap<>();
        List<String> topics = new ArrayList<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            String line = null;
            switch (a[0]) {
                case "agent" -> {
                    topics.clear();
                    topics.addAll(Arrays.asList(a).subList(5, a.length));
                    agents.put(a[1], new Agent(a[1], topics, Integer.parseInt(a[2]), Integer.parseInt(a[3]),
                            Integer.parseInt(a[4]), clock));
                    router.add(agents.get(a[1]));
                }
                case "robot" -> {
                    robots.put(a[1], new Robot(a[1], Integer.parseInt(a[2])));
                    router.add(robots.get(a[1]));
                }
                case "time" -> clock.now = Integer.parseInt(a[1]);
                case "route" -> line = router.route(new Ticket(a[1], a[2], Integer.parseInt(a[3])));
                case "close" -> line = router.close(a[1]);
                case "retry" -> line = show(router.retry());
                case "waiting" -> line = show(rest.ids());
                case "load" -> line = "" + agents.get(a[1]).load();
                default -> {
                    line = show(robots.get(a[1]).offers);
                    robots.get(a[1]).offers.clear();
                }
            }
            if (line != null) out.append(line).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
