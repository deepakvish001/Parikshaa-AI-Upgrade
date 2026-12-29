import java.io.*;
import java.util.*;

interface Ticket {
    void ride(int km);

    long fare();
}

class OrdinaryTicket implements Ticket {
    public void ride(int km) {} // TODO

    public long fare() { return 0; }
}

class ExpressTicket implements Ticket {
    public void ride(int km) {}

    public long fare() { return 0; }
}

class DayTicket implements Ticket {
    public void ride(int km) {}

    public long fare() { return 0; }
}

class TicketFactory {
    Ticket create(String kind) { return null; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        TicketFactory factory = new TicketFactory();
        Map<String, Ticket> tickets = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            Ticket ticket = tickets.get(who);
            if (name.equals("buy")) {
                try {
                    tickets.put(who, factory.create(in.next()));
                    out.append("sold\n");
                } catch (IllegalArgumentException e) {
                    out.append("refused\n");
                }
            } else if (name.equals("ride")) {
                int km = in.nextInt();
                if (ticket != null) ticket.ride(km);
            } else {
                out.append(ticket == null ? "none" : String.valueOf(ticket.fare())).append('\n');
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
