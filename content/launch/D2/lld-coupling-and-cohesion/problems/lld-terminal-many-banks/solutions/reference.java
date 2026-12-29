import java.io.*;
import java.util.*;

interface NorthLine {
    int swipe(String card, long paise);
}

interface SouthLine {
    String transfer(long rupees, String card);
}

interface Gateway {
    String charge(String card, long rupees);
}

class NorthGateway implements Gateway {
    private final NorthLine line;

    NorthGateway(NorthLine line) { this.line = line; }

    public String charge(String card, long rupees) {
        int code = line.swipe(card, rupees * 100);
        if (code == 0) return "paid";
        return code == 91 || code == 96 ? "busy" : "declined";
    }
}

class SouthGateway implements Gateway {
    private final SouthLine line;

    SouthGateway(SouthLine line) { this.line = line; }

    public String charge(String card, long rupees) {
        return switch (line.transfer(rupees, card)) {
            case "done" -> "paid";
            case "wait" -> "busy";
            default -> "declined";
        };
    }
}

class Terminal {
    private Gateway gateway;
    private final int tries;
    private long takings = 0;

    Terminal(Gateway gateway, int tries) {
        this.gateway = gateway;
        this.tries = tries;
    }

    String pay(String card, long rupees) {
        String answer = "busy";
        for (int i = 0; i < tries && answer.equals("busy"); i++) answer = gateway.charge(card, rupees);
        if (answer.equals("paid")) takings += rupees;
        return answer;
    }

    void use(Gateway gateway) { this.gateway = gateway; }

    long takings() { return takings; }
}

// ---- The program around your classes. ----
class SlipGateway implements Gateway {
    private final StringBuilder out;
    int busy = 0;

    SlipGateway(StringBuilder out) { this.out = out; }

    public String charge(String card, long rupees) {
        out.append("slip ").append(card).append(' ').append(rupees).append('\n');
        if (busy > 0) {
            busy--;
            return "busy";
        }
        return rupees <= 500 ? "paid" : "declined";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Deque<String> north = new ArrayDeque<>(), south = new ArrayDeque<>();
        SlipGateway slip = new SlipGateway(out);
        Map<String, Gateway> gateways = new HashMap<>();
        gateways.put("slip", slip);
        gateways.put("north", new NorthGateway((card, paise) -> {
            out.append("north ").append(card).append(' ').append(paise).append('\n');
            return north.isEmpty() ? 0 : Integer.parseInt(north.poll());
        }));
        gateways.put("south", new SouthGateway((rupees, card) -> {
            out.append("south ").append(rupees).append(' ').append(card).append('\n');
            return south.isEmpty() ? "done" : south.poll();
        }));
        Map<String, Terminal> terminals = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            switch (a[0]) {
                case "north" -> north.addAll(Arrays.asList(a).subList(1, a.length));
                case "south" -> south.addAll(Arrays.asList(a).subList(1, a.length));
                case "slip" -> slip.busy += Integer.parseInt(a[1]);
                case "open" -> terminals.put(a[1], new Terminal(gateways.get(a[2]), Integer.parseInt(a[3])));
                case "use" -> terminals.get(a[1]).use(gateways.get(a[2]));
                case "pay" -> out.append(terminals.get(a[1]).pay(a[2], Long.parseLong(a[3]))).append('\n');
                default -> out.append(terminals.get(a[1]).takings()).append('\n');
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
