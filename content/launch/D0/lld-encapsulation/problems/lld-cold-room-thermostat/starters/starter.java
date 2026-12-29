import java.io.*;
import java.util.*;

class Thermostat {
    Thermostat(int low, int high) {} // TODO

    boolean read(int degrees) { return false; }

    boolean setLimits(int low, int high) { return false; }

    int current() { return 0; }

    int badReadings() { return 0; }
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
