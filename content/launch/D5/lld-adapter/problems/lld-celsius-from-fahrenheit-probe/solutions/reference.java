import java.io.*;
import java.util.*;

interface Thermometer {
    int read();
}

/** The old device. It counts how often it is asked. */
class FahrenheitProbe {
    private int shown, asked = 0;

    FahrenheitProbe(int shown) { this.shown = shown; }

    int readFahrenheit() {
        asked++;
        return shown;
    }

    void show(int value) { shown = value; }

    int asked() { return asked; }
}

class ProbeAdapter implements Thermometer {
    private final FahrenheitProbe probe;

    ProbeAdapter(FahrenheitProbe probe) { this.probe = probe; }

    public int read() { return (probe.readFahrenheit() - 32) * 5 / 9; }
}

class HeatAlarm {
    private final Thermometer thermometer;
    private final int limit;

    HeatAlarm(Thermometer thermometer, int limit) {
        this.thermometer = thermometer;
        this.limit = limit;
    }

    boolean tooHot() { return thermometer.read() > limit; }
}

// ---- The program around your classes. ----
class CelsiusMeter implements Thermometer {
    int shown, asked = 0;

    CelsiusMeter(int shown) { this.shown = shown; }

    public int read() {
        asked++;
        return shown;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        FahrenheitProbe probe = null; // one of these two is the current device
        CelsiusMeter meter = null;
        Thermometer thermometer = null;
        HeatAlarm alarm = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "probe" -> {
                    probe = new FahrenheitProbe(in.nextInt());
                    thermometer = new ProbeAdapter(probe);
                }
                case "meter" -> {
                    probe = null;
                    meter = new CelsiusMeter(in.nextInt());
                    thermometer = meter;
                }
                case "show" -> {
                    int value = in.nextInt();
                    if (probe != null) probe.show(value);
                    else meter.shown = value;
                }
                case "watch" -> alarm = new HeatAlarm(thermometer, in.nextInt());
                case "read" -> out.append(thermometer.read()).append('\n');
                case "check" -> out.append(alarm.tooHot() ? "yes" : "no").append('\n');
                default -> out.append(probe != null ? probe.asked() : meter.asked).append('\n');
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
