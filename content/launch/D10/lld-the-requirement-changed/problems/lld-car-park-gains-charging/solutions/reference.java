import java.io.*;
import java.util.*;

interface Pass {
    int minutesToPay(int from, int to);
    void stayed(int from, int to);
}

class PeriodPass implements Pass {
    private final int first, last;

    PeriodPass(int first, int last) {
        this.first = first;
        this.last = last;
    }

    public int minutesToPay(int from, int to) {
        int free = Math.max(0, Math.min(to, last) - Math.max(from, first));
        return to - from - free;
    }

    public void stayed(int from, int to) {}
}

class MinutesPass implements Pass {
    private int left;

    MinutesPass(int minutes) { this.left = minutes; }

    public int minutesToPay(int from, int to) { return Math.max(0, to - from - left); }

    public void stayed(int from, int to) { left = Math.max(0, left - (to - from)); }
}

class CarPark {
    private static class Stay {
        final int slot, since;
        int units = 0;

        Stay(int slot, int since) {
            this.slot = slot;
            this.since = since;
        }
    }

    private final int slots, rate, unitPrice;
    private final Set<Integer> charging;
    private final Map<String, Stay> stays = new HashMap<>();
    private final Map<String, Pass> passes = new HashMap<>();

    CarPark(int slots, List<Integer> charging, int rate, int unitPrice) {
        this.slots = slots;
        this.charging = new HashSet<>(charging);
        this.rate = rate;
        this.unitPrice = unitPrice;
    }

    int enter(String plate, boolean needsCharger, int now) {
        if (stays.containsKey(plate)) return 0;
        int plain = 0, withCharger = 0;
        for (int slot : free()) {
            if (charging.contains(slot)) withCharger = withCharger == 0 ? slot : withCharger;
            else plain = plain == 0 ? slot : plain;
        }
        int slot = needsCharger || plain == 0 ? withCharger : plain;
        if (slot > 0) stays.put(plate, new Stay(slot, now));
        return slot;
    }

    boolean charge(String plate, int units) {
        Stay stay = stays.get(plate);
        if (stay == null || !charging.contains(stay.slot)) return false;
        stay.units += units;
        return true;
    }

    void setPass(String plate, Pass pass) { passes.put(plate, pass); }

    int fee(String plate, int now) {
        Stay stay = stays.get(plate);
        if (stay == null) return -1;
        Pass pass = passes.get(plate);
        int minutes = pass == null ? now - stay.since : pass.minutesToPay(stay.since, now);
        return (minutes + 59) / 60 * rate + stay.units * unitPrice;
    }

    int leave(String plate, int now) {
        int fee = fee(plate, now);
        Stay stay = stays.remove(plate);
        if (stay != null && passes.containsKey(plate)) passes.get(plate).stayed(stay.since, now);
        return fee;
    }

    List<Integer> free() {
        Set<Integer> taken = new HashSet<>();
        for (Stay stay : stays.values()) taken.add(stay.slot);
        List<Integer> out = new ArrayList<>();
        for (int slot = 1; slot <= slots; slot++) if (!taken.contains(slot)) out.add(slot);
        return out;
    }
}

// ---- The program around your classes. ----
class FreeStays implements Pass {
    private int left;

    FreeStays(int stays) { this.left = stays; }

    public int minutesToPay(int from, int to) { return left > 0 ? 0 : to - from; }

    public void stayed(int from, int to) { left--; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CarPark park = null;
        Map<String, Pass> passes = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "park" -> {
                    int slots = in.nextInt(), rate = in.nextInt(), unitPrice = in.nextInt();
                    List<Integer> charging = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) charging.add(in.nextInt());
                    park = new CarPark(slots, charging, rate, unitPrice);
                }
                case "period" -> passes.put(in.next(), new PeriodPass(in.nextInt(), in.nextInt()));
                case "minutes" -> passes.put(in.next(), new MinutesPass(in.nextInt()));
                case "stays" -> passes.put(in.next(), new FreeStays(in.nextInt()));
                case "give" -> park.setPass(in.next(), passes.get(in.next()));
                case "enter" -> out.append(park.enter(in.next(), in.next().equals("electric"), in.nextInt())).append('\n');
                case "charge" -> out.append(park.charge(in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "fee" -> out.append(park.fee(in.next(), in.nextInt())).append('\n');
                case "leave" -> out.append(park.leave(in.next(), in.nextInt())).append('\n');
                default -> {
                    StringBuilder row = new StringBuilder();
                    for (int slot : park.free()) row.append(row.length() == 0 ? "" : " ").append(slot);
                    out.append(row.length() == 0 ? "-" : row).append('\n');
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
