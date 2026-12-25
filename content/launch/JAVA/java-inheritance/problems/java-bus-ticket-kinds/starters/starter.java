import java.io.*;
import java.util.*;

class Ticket {
    String name() {
        return "full";
    }

    int fare(int km) {
        return 11 + 2 * km;
    }

    final int roundTrip(int km) {
        return Math.max(0, 2 * fare(km) - 5);
    }
}

// Give each child its own name() and fare(int km).
class HalfTicket extends Ticket {}
class SeniorTicket extends Ticket {}
class PassTicket extends Ticket {}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Ticket[] kinds = {new Ticket(), new HalfTicket(), new SeniorTicket(), new PassTicket()};
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            Ticket t = kinds[in.nextInt()];
            int km = in.nextInt();
            int both = t.roundTrip(km);
            total += both;
            out.append(t.name()).append(' ').append(t.fare(km)).append(' ').append(both).append('\n');
        }
        out.append(total);
        System.out.println(out);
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
