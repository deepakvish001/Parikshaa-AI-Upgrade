import java.io.*;
import java.util.*;

class Ticket {
    // TODO: the constructor is yours

    static int madeSoFar() { return 0; }

    String passenger() { return ""; }

    String label() { return ""; }

    int number() { return 0; }
}

class BookingCounter {
    BookingCounter(String code) {}

    Ticket issue(String passenger) { return new Ticket(); }

    boolean cancel(Ticket ticket) { return false; }

    int issued() { return 0; }

    int active() { return 0; }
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
