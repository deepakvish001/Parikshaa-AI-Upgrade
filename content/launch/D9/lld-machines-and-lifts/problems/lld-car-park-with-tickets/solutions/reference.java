import java.io.*;
import java.util.*;

interface FeeRule {
    int fee(String size, int minutes);
}

class HourlyFee implements FeeRule {
    private final int freeMinutes;
    private final Map<String, Integer> rates;

    HourlyFee(int freeMinutes, Map<String, Integer> rates) {
        this.freeMinutes = freeMinutes;
        this.rates = new HashMap<>(rates);
    }

    public int fee(String size, int minutes) {
        return minutes <= freeMinutes ? 0 : rates.get(size) * ((minutes + 59) / 60);
    }
}

class Level {
    final int number;
    final Map<String, Integer> free = new HashMap<>();
    boolean open = true;

    Level(int number, int bikes, int cars, int trucks) {
        this.number = number;
        free.put("bike", bikes);
        free.put("car", cars);
        free.put("truck", trucks);
    }

    void change(String spot, int by) { free.merge(spot, by, Integer::sum); }
}

class Ticket {
    final String plate, size, spot;
    final Level level;
    final int minute;
    final FeeRule rule;

    Ticket(String plate, String size, Level level, String spot, int minute, FeeRule rule) {
        this.plate = plate;
        this.size = size;
        this.level = level;
        this.spot = spot;
        this.minute = minute;
        this.rule = rule;
    }
}

class CarPark {
    private static final List<String> SIZES = List.of("bike", "car", "truck");
    private FeeRule rule;
    private int last = 0;
    private final List<Level> levels = new ArrayList<>();
    private final Map<Integer, Ticket> tickets = new HashMap<>();
    private final Map<String, Ticket> byPlate = new HashMap<>();

    CarPark(FeeRule feeRule) { this.rule = feeRule; }

    int addLevel(int bikes, int cars, int trucks) {
        levels.add(new Level(levels.size() + 1, bikes, cars, trucks));
        return levels.size();
    }

    boolean closeLevel(int level) { return setOpen(level, false); }

    boolean openLevel(int level) { return setOpen(level, true); }

    private boolean setOpen(int level, boolean open) {
        if (level > levels.size() || levels.get(level - 1).open == open) return false;
        levels.get(level - 1).open = open;
        return true;
    }

    void setFeeRule(FeeRule rule) { this.rule = rule; }

    int park(String plate, String size, int minute) {
        if (byPlate.containsKey(plate)) return 0;
        for (String spot : SIZES.subList(SIZES.indexOf(size), SIZES.size())) {
            for (Level level : levels) {
                if (!level.open || level.free.get(spot) == 0) continue;
                level.change(spot, -1);
                Ticket ticket = new Ticket(plate, size, level, spot, minute, rule);
                tickets.put(++last, ticket);
                byPlate.put(plate, ticket);
                return last;
            }
        }
        return 0;
    }

    int leave(int ticket, int minute) {
        Ticket t = tickets.remove(ticket);
        if (t == null) return -1;
        byPlate.remove(t.plate);
        t.level.change(t.spot, 1);
        return t.rule.fee(t.size, minute - t.minute);
    }

    String where(String plate) {
        Ticket t = byPlate.get(plate);
        return t == null ? "none" : t.level.number + " " + t.spot;
    }

    int free(String size) {
        int sum = 0;
        for (Level level : levels) if (level.open) sum += level.free.get(size);
        return sum;
    }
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
