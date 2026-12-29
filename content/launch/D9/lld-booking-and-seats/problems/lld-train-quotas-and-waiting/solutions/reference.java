import java.io.*;
import java.util.*;

interface QuotaRule {
    boolean allows(int age, boolean woman);
}

interface Notice {
    void movedUp(int ticket, int seat);
}

class Ticket {
    final int number;
    Pool pool;
    int seat = 0;
    boolean cancelled = false;

    Ticket(int number, Pool pool) {
        this.number = number;
        this.pool = pool;
    }
}

class Pool {
    final TreeSet<Integer> free = new TreeSet<>();
    final List<Ticket> waiting = new ArrayList<>();

    void add(Ticket ticket) {
        if (free.isEmpty()) waiting.add(ticket);
        else ticket.seat = free.pollFirst();
    }

    void remove(Ticket ticket) {
        if (ticket.seat == 0) {
            waiting.remove(ticket);
        } else {
            free.add(ticket.seat);
            ticket.seat = 0;
        }
    }

    void join(Pool other) {
        free.addAll(other.free);
        waiting.addAll(other.waiting);
        waiting.sort(Comparator.comparingInt(t -> t.number));
    }

    void fill(Notice notice) {
        while (!free.isEmpty() && !waiting.isEmpty()) {
            Ticket ticket = waiting.remove(0);
            ticket.seat = free.pollFirst();
            notice.movedUp(ticket.number, ticket.seat);
        }
    }
}

class Quota {
    final Pool pool = new Pool();
    private final int longest;
    private final QuotaRule rule;

    Quota(int first, int seats, int longest, QuotaRule rule) {
        for (int seat = first; seat < first + seats; seat++) pool.free.add(seat);
        this.longest = longest;
        this.rule = rule;
    }

    boolean takes(int age, boolean woman) {
        return (!pool.free.isEmpty() || pool.waiting.size() < longest) && rule.allows(age, woman);
    }
}

class Train {
    private final Notice notice;
    private final Map<String, Quota> quotas = new LinkedHashMap<>();
    private final List<Ticket> tickets = new ArrayList<>();
    private int size = 0;
    private boolean charted = false;

    Train(Notice notice) { this.notice = notice; }

    boolean addQuota(String name, int seats, int longest, QuotaRule rule) {
        if (charted || quotas.containsKey(name)) return false;
        quotas.put(name, new Quota(size + 1, seats, longest, rule));
        size += seats;
        return true;
    }

    int book(String quota, int age, boolean woman) {
        Quota found = quotas.get(quota);
        if (charted || found == null || !found.takes(age, woman)) return 0;
        Ticket ticket = new Ticket(tickets.size() + 1, found.pool);
        tickets.add(ticket);
        ticket.pool.add(ticket);
        return ticket.number;
    }

    boolean cancel(int number) {
        if (number > tickets.size() || tickets.get(number - 1).cancelled) return false;
        Ticket ticket = tickets.get(number - 1);
        ticket.cancelled = true;
        ticket.pool.remove(ticket);
        ticket.pool.fill(notice);
        return true;
    }

    boolean makeChart() {
        if (charted) return false;
        charted = true;
        Pool whole = new Pool();
        for (Quota quota : quotas.values()) whole.join(quota.pool);
        for (Ticket ticket : tickets) ticket.pool = whole;
        whole.fill(notice);
        return true;
    }

    String status(int number) {
        if (number > tickets.size()) return "unknown";
        Ticket ticket = tickets.get(number - 1);
        if (ticket.cancelled) return "cancelled";
        return ticket.seat > 0 ? "seat " + ticket.seat : "waiting " + (ticket.pool.waiting.indexOf(ticket) + 1);
    }

    List<Integer> seats() {
        List<Integer> row = new ArrayList<>(Collections.nCopies(size, 0));
        for (Ticket ticket : tickets) if (ticket.seat > 0) row.set(ticket.seat - 1, ticket.number);
        return row;
    }
}

// ---- The program around your classes. ----
class All implements QuotaRule {
    public boolean allows(int age, boolean woman) { return true; }
}

class Women implements QuotaRule {
    public boolean allows(int age, boolean woman) { return woman; }
}

class FromAge implements QuotaRule {
    private final int least;

    FromAge(int least) { this.least = least; }

    public boolean allows(int age, boolean woman) { return age >= least; }
}

class Printer implements Notice {
    final StringBuilder out = new StringBuilder();

    public void movedUp(int ticket, int seat) {
        out.append("up ").append(ticket).append(' ').append(seat).append('\n');
    }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    static QuotaRule rule(In in) throws IOException {
        String kind = in.next();
        if (kind.equals("all")) return new All();
        return kind.equals("women") ? new Women() : new FromAge(in.nextInt());
    }

    static String joined(List<Integer> row) {
        StringBuilder text = new StringBuilder();
        for (int ticket : row) text.append(text.length() == 0 ? "" : " ").append(ticket);
        row.clear();
        return text.length() == 0 ? "-" : text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Printer printer = new Printer();
        Train train = new Train(printer);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            String said = switch (name) {
                case "quota" -> word(train.addQuota(in.next(), in.nextInt(), in.nextInt(), rule(in)));
                case "book" -> "" + train.book(in.next(), in.nextInt(), in.next().equals("w"));
                case "cancel" -> word(train.cancel(in.nextInt()));
                case "chart" -> word(train.makeChart());
                case "status" -> train.status(in.nextInt());
                default -> joined(train.seats());
            };
            printer.out.append(said).append('\n');
        }
        System.out.print(printer.out);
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
