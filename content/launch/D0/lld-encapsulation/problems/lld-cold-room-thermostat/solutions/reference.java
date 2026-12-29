import java.io.*;
import java.util.*;

class Thermostat {
    private int low, high, temperature;
    private int bad = 0;

    Thermostat(int low, int high) {
        this.low = low;
        this.high = high;
        this.temperature = low;
    }

    private void keep(int degrees) { temperature = Math.max(low, Math.min(high, degrees)); }

    boolean read(int degrees) {
        keep(degrees);
        boolean good = temperature == degrees;
        if (!good) bad++;
        return good;
    }

    boolean setLimits(int low, int high) {
        if (low > high) return false;
        this.low = low;
        this.high = high;
        keep(temperature);
        return true;
    }

    int current() { return temperature; }

    int badReadings() { return bad; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Thermostat> rooms = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            if (name.equals("room")) {
                rooms.put(who, new Thermostat(in.nextInt(), in.nextInt()));
                continue;
            }
            Thermostat room = rooms.get(who);
            switch (name) {
                case "read" -> out.append(room.read(in.nextInt()) ? "yes" : "no");
                case "limits" -> out.append(room.setLimits(in.nextInt(), in.nextInt()) ? "yes" : "no");
                case "now" -> out.append(room.current());
                default -> out.append(room.badReadings());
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
