import java.io.*;
import java.util.*;

interface Payments {
    String pay(String order, int rupees);

    int collected();
}

/** The old class. Paise as 8 digits go in, a code comes out. */
class OldGateway {
    int paise, busy = 0;
    boolean fault = false;
    final Set<String> done = new HashSet<>();
    final List<String> calls = new ArrayList<>();

    OldGateway(int balance) { paise = balance * 100; }

    String doTxn(String amount, String order) {
        calls.add(amount + ":" + order);
        if (busy > 0) {
            busy--;
            return "91";
        }
        if (fault) {
            fault = false;
            return "05";
        }
        if (amount.length() != 8) return "30";
        if (done.contains(order)) return "94";
        int cost = Integer.parseInt(amount);
        if (cost > paise) return "51";
        paise -= cost;
        done.add(order);
        return "00";
    }
}

class GatewayPayments implements Payments {
    private static final Map<String, String> WORDS =
            Map.of("00", "paid", "51", "no-money", "94", "already-paid", "91", "try-later");
    private final OldGateway gateway;
    private int collected = 0;

    GatewayPayments(OldGateway gateway) { this.gateway = gateway; }

    public String pay(String order, int rupees) {
        if (rupees < 1 || rupees > 99999) return "bad-amount";
        String amount = String.format("%08d", rupees * 100);
        String code = "91";
        for (int call = 0; call < 3 && code.equals("91"); call++) code = gateway.doTxn(amount, order);
        if (code.equals("00")) collected += rupees;
        return WORDS.getOrDefault(code, "failed");
    }

    public int collected() { return collected; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, OldGateway> gateways = new HashMap<>();
        Map<String, Payments> shops = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), shop = in.next();
            OldGateway gateway = gateways.get(shop);
            switch (name) {
                case "shop" -> {
                    gateway = new OldGateway(in.nextInt());
                    gateways.put(shop, gateway);
                    shops.put(shop, new GatewayPayments(gateway));
                }
                case "pay" -> out.append(shops.get(shop).pay(in.next(), in.nextInt())).append('\n');
                case "busy" -> gateway.busy = in.nextInt();
                case "fault" -> gateway.fault = true;
                case "collected" -> out.append(shops.get(shop).collected()).append('\n');
                default -> {
                    out.append(gateway.calls.isEmpty() ? "-" : String.join(" ", gateway.calls)).append('\n');
                    gateway.calls.clear();
                }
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
