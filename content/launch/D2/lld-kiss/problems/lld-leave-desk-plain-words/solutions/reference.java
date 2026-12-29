import java.io.*;
import java.util.*;

class LeaveDesk {
    private static final Map<String, Integer> NOTICE = Map.of("casual", 2, "sick", 0, "earned", 7, "study", 20);
    private static final int LONGEST_WITHOUT_MANAGER = 3;
    private final Queue<Integer> waiting = new ArrayDeque<>();
    private int left;

    LeaveDesk(int balance) { left = balance; }

    String ask(String kind, int days, int notice) {
        if (days > left) return "balance";
        if (notice < NOTICE.get(kind)) return "notice";
        if (days > LONGEST_WITHOUT_MANAGER) {
            waiting.add(days);
            return "manager";
        }
        left -= days;
        return "approved";
    }

    String settle(boolean agreed) {
        if (waiting.isEmpty()) return "none";
        int days = waiting.remove();
        if (!agreed) return "refused";
        if (days > left) return "balance";
        left -= days;
        return "approved";
    }

    int left() { return left; }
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
