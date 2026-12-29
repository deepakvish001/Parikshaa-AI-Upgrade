import java.io.*;
import java.util.*;

interface Readable {
    int read();
}

interface Switchable {
    void turnOn();

    void turnOff();

    boolean isOn();
}

interface Dimmable {
    void setLevel(int level);
}

/** The old base class: every device can do everything. */
abstract class Device implements Readable, Switchable, Dimmable {
    protected boolean lit = false;

    public int read() { return 0; }

    public void turnOn() { lit = true; }

    public void turnOff() { lit = false; }

    public boolean isOn() { return lit; }

    public void setLevel(int level) {}
}

class Thermometer extends Device {
    private final int degrees;

    Thermometer(int degrees) { this.degrees = degrees; }

    public int read() { return degrees; }
}

class Plug extends Device {}

class DimLight extends Device {
    private int level = 100;

    public int read() { return lit ? level : 0; }

    public void setLevel(int level) {
        lit = level > 0;
        if (level > 0) this.level = level;
    }
}

class SwitchPanel {
    private final List<Device> devices = new ArrayList<>();

    int attach(Switchable device) {
        if (!(device instanceof Device known)) return 0;
        devices.add(known);
        return devices.size();
    }

    String press(int button) {
        if (button < 1 || button > devices.size()) return "no-button";
        Device device = devices.get(button - 1);
        if (device.isOn()) {
            device.turnOff();
            return "off";
        }
        device.turnOn();
        return "on";
    }

    int allOff() {
        int lit = 0;
        for (Device device : devices) {
            if (device.isOn()) {
                device.turnOff();
                lit++;
            }
        }
        return lit;
    }
}

// ---- The program around your classes. ----
class Fan implements Switchable {
    private boolean spins = false;
    int ons = 0, offs = 0;

    public void turnOn() {
        spins = true;
        ons++;
    }

    public void turnOff() {
        spins = false;
        offs++;
    }

    public boolean isOn() { return spins; }
}

public class Main {
    static String roles(Object d) {
        List<String> has = new ArrayList<>();
        if (d instanceof Readable) has.add("read");
        if (d instanceof Switchable) has.add("switch");
        if (d instanceof Dimmable) has.add("dim");
        return has.isEmpty() ? "-" : String.join(" ", has);
    }

    static String use(String what, Object d, SwitchPanel panel, int level) {
        if (what.equals("read")) return d instanceof Readable r ? "" + r.read() : "cannot";
        if (what.equals("dim")) {
            if (!(d instanceof Dimmable m)) return "cannot";
            m.setLevel(level);
            return "ok";
        }
        if (!(d instanceof Switchable s)) return "cannot";
        if (what.equals("attach")) return "" + panel.attach(s);
        if (what.equals("state")) return s.isOn() ? "on" : "off";
        if (what.equals("on")) s.turnOn();
        else s.turnOff();
        return "ok";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        SwitchPanel panel = new SwitchPanel();
        Map<String, Object> home = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            switch (what) {
                case "thermo" -> home.put(in.next(), new Thermometer(in.nextInt()));
                case "plug" -> home.put(in.next(), new Plug());
                case "light" -> home.put(in.next(), new DimLight());
                case "fan" -> home.put(in.next(), new Fan());
                case "press" -> out.append(panel.press(in.nextInt())).append('\n');
                case "alloff" -> out.append(panel.allOff()).append('\n');
                case "roles" -> out.append(roles(home.get(in.next()))).append('\n');
                case "calls" -> {
                    Fan fan = (Fan) home.get(in.next());
                    out.append(fan.ons).append(' ').append(fan.offs).append('\n');
                }
                default -> {
                    Object d = home.get(in.next());
                    out.append(use(what, d, panel, what.equals("dim") ? in.nextInt() : 0)).append('\n');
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
