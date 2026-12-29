import java.io.*;
import java.util.*;

interface FeeRule {
    int fee(String size, int minutes);
}

class HourlyFee implements FeeRule {
    HourlyFee(int freeMinutes, Map<String, Integer> rates) {} // TODO

    public int fee(String size, int minutes) { return 0; }
}

class CarPark {
    CarPark(FeeRule feeRule) {}

    int addLevel(int bikes, int cars, int trucks) { return 0; }

    boolean closeLevel(int level) { return false; }

    boolean openLevel(int level) { return false; }

    void setFeeRule(FeeRule rule) {}

    int park(String plate, String size, int minute) { return 0; }

    int leave(int ticket, int minute) { return 0; }

    String where(String plate) { return ""; }

    int free(String size) { return 0; }
}

// ---- The program around your classes. ----
class FlatFee implements FeeRule {
    private final int amount;

    FlatFee(int amount) { this.amount = amount; }

    public int fee(String size, int minutes) { return amount; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Integer> rates = new HashMap<>(Map.of("bike", 10, "car", 20, "truck", 50));
        Map<String, CarPark> parks = new HashMap<>();
        CarPark cp = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "at" -> cp = parks.computeIfAbsent(in.next(), k -> new CarPark(new HourlyFee(0, rates)));
                case "rates" -> {
                    rates.put("bike", in.nextInt());
                    rates.put("car", in.nextInt());
                    rates.put("truck", in.nextInt());
                }
                case "hourly" -> cp.setFeeRule(new HourlyFee(in.nextInt(), rates));
                case "flat" -> cp.setFeeRule(new FlatFee(in.nextInt()));
                case "level" -> out.append(cp.addLevel(in.nextInt(), in.nextInt(), in.nextInt())).append('\n');
                case "close" -> out.append(cp.closeLevel(in.nextInt()) ? "yes\n" : "no\n");
                case "open" -> out.append(cp.openLevel(in.nextInt()) ? "yes\n" : "no\n");
                case "park" -> out.append(cp.park(in.next(), in.next(), in.nextInt())).append('\n');
                case "leave" -> out.append(cp.leave(in.nextInt(), in.nextInt())).append('\n');
                case "where" -> out.append(cp.where(in.next())).append('\n');
                default -> out.append(cp.free(in.next())).append('\n');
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
