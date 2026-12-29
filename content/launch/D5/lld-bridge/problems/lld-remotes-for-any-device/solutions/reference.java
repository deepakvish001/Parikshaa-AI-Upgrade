import java.io.*;
import java.util.*;

interface Device {
    boolean isOn();

    void power(boolean on);

    int level();

    void setLevel(int level);

    int topLevel();
}

class Tv implements Device {
    private boolean on = false;
    private int level = 10;

    public boolean isOn() { return on; }

    public void power(boolean on) { this.on = on; }

    public int level() { return level; }

    public void setLevel(int level) { this.level = Math.max(0, Math.min(40, level)); }

    public int topLevel() { return 40; }
}

class Fan implements Device {
    private boolean on = false;
    private int level = 1;

    public boolean isOn() { return on; }

    public void power(boolean on) {
        this.on = on;
        if (!on) level = 1;
    }

    public int level() { return level; }

    public void setLevel(int level) { this.level = Math.max(1, Math.min(5, level)); }

    public int topLevel() { return 5; }
}

class Remote {
    protected Device device;

    Remote(Device device) { this.device = device; }

    boolean press() {
        device.power(!device.isOn());
        return device.isOn();
    }

    int up() {
        if (device.isOn() && device.level() < device.topLevel()) device.setLevel(device.level() + 1);
        return device.level();
    }

    int down() {
        if (device.isOn() && device.level() > 0) device.setLevel(device.level() - 1);
        return device.level();
    }
}

class SmartRemote extends Remote {
    private static final int NONE = -1;
    private int kept = NONE;

    SmartRemote(Device device) { super(device); }

    private void giveBack() {
        if (kept == NONE) return;
        device.setLevel(kept);
        kept = NONE;
    }

    @Override
    boolean press() {
        kept = NONE;
        return super.press();
    }

    @Override
    int up() {
        if (device.isOn()) giveBack();
        return super.up();
    }

    @Override
    int down() {
        if (device.isOn()) giveBack();
        return super.down();
    }

    int mute() {
        if (device.isOn()) {
            if (kept == NONE) {
                kept = device.level();
                device.setLevel(0);
            } else {
                giveBack();
            }
        }
        return device.level();
    }

    int jump(int level) {
        kept = NONE;
        if (!device.isOn()) device.power(true);
        device.setLevel(Math.min(level, device.topLevel()));
        return device.level();
    }

    void connect(Device device) {
        giveBack();
        this.device = device;
    }
}

// ---- The program around your classes. ----
class Heater implements Device {
    private final StringBuilder out;
    private boolean on = false;
    private int level = 4;

    Heater(StringBuilder out) { this.out = out; }

    public boolean isOn() { return on; }

    public void power(boolean on) {
        this.on = on;
        out.append("heater power ").append(on ? "on" : "off").append('\n');
    }

    public int level() { return level; }

    public void setLevel(int level) {
        this.level = level;
        out.append("heater level ").append(level).append('\n');
    }

    public int topLevel() { return 9; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Device> devices = new HashMap<>();
        Map<String, Remote> remotes = new HashMap<>();
        Map<String, SmartRemote> smart = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            switch (name) {
                case "tv" -> devices.put(key, new Tv());
                case "fan" -> devices.put(key, new Fan());
                case "heater" -> devices.put(key, new Heater(out));
                case "basic" -> remotes.put(key, new Remote(devices.get(in.next())));
                case "smart" -> {
                    SmartRemote r = new SmartRemote(devices.get(in.next()));
                    smart.put(key, r);
                    remotes.put(key, r);
                }
                case "press" -> {
                    boolean on = remotes.get(key).press();
                    out.append(on ? "on\n" : "off\n");
                }
                case "up" -> {
                    int level = remotes.get(key).up();
                    out.append(level).append('\n');
                }
                case "down" -> {
                    int level = remotes.get(key).down();
                    out.append(level).append('\n');
                }
                case "mute" -> {
                    int level = smart.get(key).mute();
                    out.append(level).append('\n');
                }
                case "jump" -> {
                    int level = smart.get(key).jump(in.nextInt());
                    out.append(level).append('\n');
                }
                case "connect" -> smart.get(key).connect(devices.get(in.next()));
                default -> {
                    Device d = devices.get(key);
                    out.append(d.isOn() ? "on " : "off ").append(d.level()).append('\n');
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
