import java.io.*;
import java.util.*;

class LeaveDesk {
    private int b;

    LeaveDesk(int balance) { b = balance; }

    String ask(String kind, int days, int notice) {
        int k = "cse".indexOf(kind.charAt(0)) << 2;
        int m = (days > b ? 1 : 0) | (notice < (0x702 >> k & 15) ? 2 : 0) | (days > 3 ? 4 : 0);
        b -= days & -(m == 0 ? 1 : 0);
        return (m & 3) != 0 ? "no" : new String[] {"approved", "manager"}[m >> 2];
    }

    String settle(boolean agreed) {
        return "none"; // TODO
    }

    int left() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, LeaveDesk> desks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            if (command.equals("person")) {
                desks.put(name, new LeaveDesk(in.nextInt()));
                continue;
            }
            LeaveDesk desk = desks.get(name);
            switch (command) {
                case "ask" -> out.append(desk.ask(in.next(), in.nextInt(), in.nextInt()));
                case "settle" -> out.append(desk.settle(in.next().equals("yes")));
                default -> out.append(desk.left());
            }
            out.append('\n');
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
