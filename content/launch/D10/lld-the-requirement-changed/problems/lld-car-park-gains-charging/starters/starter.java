import java.io.*;
import java.util.*;

interface Pass {
    int minutesToPay(int from, int to);
    void stayed(int from, int to);
}

class PeriodPass implements Pass {
    PeriodPass(int first, int last) {} // TODO: a pass for some days

    public int minutesToPay(int from, int to) { return to - from; }

    public void stayed(int from, int to) {}
}

class MinutesPass implements Pass {
    MinutesPass(int minutes) {} // new: a pass with prepaid minutes

    public int minutesToPay(int from, int to) { return to - from; }

    public void stayed(int from, int to) {}
}

class CarPark {
    int rate;
    String[] plates; // slot -> plate, slot 0 is not used
    int[] since;

    CarPark(int slots, List<Integer> charging, int rate, int unitPrice) {
        this.rate = rate;
        this.plates = new String[slots + 1];
        this.since = new int[slots + 1];
    }

    int slotOf(String plate) {
        for (int slot = 1; slot < plates.length; slot++) {
            if (plate.equals(plates[slot])) return slot;
        }
        return 0;
    }

    int enter(String plate, boolean needsCharger, int now) {
        if (slotOf(plate) != 0) return 0;
        for (int slot = 1; slot < plates.length; slot++) {
            if (plates[slot] == null) {
                plates[slot] = plate;
                since[slot] = now;
                return slot;
            }
        }
        return 0;
    }

    boolean charge(String plate, int units) { return false; } // new

    void setPass(String plate, Pass pass) {} // new

    int fee(String plate, int now) {
        int slot = slotOf(plate);
        if (slot == 0) return -1;
        int minutes = now - since[slot];
        int hours = minutes / 60;
        if (minutes % 60 > 0) hours++;
        return hours * rate;
    }

    int leave(String plate, int now) {
        int slot = slotOf(plate);
        if (slot == 0) return -1;
        int minutes = now - since[slot];
        int hours = minutes / 60;
        if (minutes % 60 > 0) hours++;
        plates[slot] = null;
        return hours * rate;
    }

    List<Integer> free() {
        List<Integer> out = new ArrayList<>();
        for (int slot = 1; slot < plates.length; slot++) {
            if (plates[slot] == null) out.add(slot);
        }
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
