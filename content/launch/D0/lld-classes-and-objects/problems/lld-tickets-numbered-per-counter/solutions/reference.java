import java.io.*;
import java.util.*;

class Ticket {
    private static int made = 0;
    private final String passenger, label;
    private final int number;

    Ticket(String passenger, String label) {
        this.passenger = passenger;
        this.label = label;
        this.number = ++made;
    }

    static int madeSoFar() { return made; }

    String passenger() { return passenger; }

    String label() { return label; }

    int number() { return number; }
}

class BookingCounter {
    private final String code;
    private final Set<Ticket> active = new HashSet<>();
    private int issued = 0;

    BookingCounter(String code) { this.code = code; }

    Ticket issue(String passenger) {
        issued++;
        Ticket ticket = new Ticket(passenger, code + "-" + issued);
        active.add(ticket);
        return ticket;
    }

    boolean cancel(Ticket ticket) { return active.remove(ticket); }

    int issued() { return issued; }

    int active() { return active.size(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, BookingCounter> counters = new HashMap<>();
        List<Ticket> tickets = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> counters.put(in.next(), new BookingCounter(in.next()));
                case "issue" -> {
                    Ticket t = counters.get(in.next()).issue(in.next());
                    tickets.add(t);
                    out.append(t.label() + " " + t.number() + "\n");
                }
                case "cancel" -> out.append(
                        counters.get(in.next()).cancel(tickets.get(in.nextInt() - 1)) ? "ok\n" : "refused\n");
                case "show" -> {
                    Ticket t = tickets.get(in.nextInt() - 1);
                    out.append(t.passenger() + " " + t.label() + " " + t.number() + "\n");
                }
                case "counts" -> {
                    BookingCounter c = counters.get(in.next());
                    out.append(c.issued() + " " + c.active() + "\n");
                }
                default -> out.append(Ticket.madeSoFar()).append('\n');
            }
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
