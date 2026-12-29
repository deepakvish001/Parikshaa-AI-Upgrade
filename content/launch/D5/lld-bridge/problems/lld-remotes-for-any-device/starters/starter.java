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
    public boolean isOn() { return false; } // TODO

    public void power(boolean on) {}

    public int level() { return 0; }

    public void setLevel(int level) {}

    public int topLevel() { return 0; }
}

class Fan implements Device {
    public boolean isOn() { return false; }

    public void power(boolean on) {}

    public int level() { return 0; }

    public void setLevel(int level) {}

    public int topLevel() { return 0; }
}

class Remote {
    Remote(Device device) {}

    boolean press() { return false; }

    int up() { return 0; }

    int down() { return 0; }
}

class SmartRemote extends Remote {
    SmartRemote(Device device) { super(device); }

    int mute() { return 0; }

    int jump(int level) { return 0; }

    void connect(Device device) {}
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
