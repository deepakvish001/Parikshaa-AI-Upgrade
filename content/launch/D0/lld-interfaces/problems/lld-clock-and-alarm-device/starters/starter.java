import java.io.*;
import java.util.*;

interface Clock {
    int now();

    void advance(int minutes);
}

interface Alarm {
    void wakeAt(int minute);

    void off();

    int takeRings();
}

class WallClock implements Clock {
    WallClock(int start) {} // TODO

    public int now() { return 0; }

    public void advance(int minutes) {}
}

class AlarmClock implements Clock, Alarm {
    AlarmClock(int start) {}

    public int now() { return 0; }

    public void advance(int minutes) {}

    public void wakeAt(int minute) {}

    public void off() {}

    public int takeRings() { return 0; }
}

class House {
    void addClock(Clock clock) {}

    void addAlarm(Alarm alarm) {}

    void advance(int minutes) {}

    List<Integer> times() { return new ArrayList<>(); }

    int rings() { return 0; }
}

// ---- The program around your classes. ----
class SlowClock implements Clock {
    private int time;

    SlowClock(int start) { time = start; }

    public int now() { return time; }

    public void advance(int minutes) { time = (time + minutes / 2) % 1440; }
}

class DoorBell implements Alarm {
    private int pressed = 0;

    void press() { pressed++; }

    public void wakeAt(int minute) {}

    public void off() {}

    public int takeRings() {
        int taken = pressed;
        pressed = 0;
        return taken;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        House house = new House();
        Map<String, Clock> clocks = new HashMap<>();
        Map<String, Alarm> alarms = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next();
            switch (word) {
                case "wall", "slow" -> {
                    String name = in.next();
                    int start = in.nextInt();
                    Clock clock = word.equals("wall") ? new WallClock(start) : new SlowClock(start);
                    clocks.put(name, clock);
                    house.addClock(clock);
                }
                case "bell" -> {
                    DoorBell bell = new DoorBell();
                    alarms.put(in.next(), bell);
                    house.addAlarm(bell);
                }
                case "alarm" -> {
                    String name = in.next();
                    AlarmClock both = new AlarmClock(in.nextInt());
                    String where = in.next();
                    clocks.put(name, both);
                    alarms.put(name, both);
                    if (!where.equals("alarms")) house.addClock(both);
                    if (!where.equals("clocks")) house.addAlarm(both);
                }
                case "press" -> ((DoorBell) alarms.get(in.next())).press();
                case "wake" -> alarms.get(in.next()).wakeAt(in.nextInt());
                case "off" -> alarms.get(in.next()).off();
                case "move" -> clocks.get(in.next()).advance(in.nextInt());
                case "now" -> out.append(clocks.get(in.next()).now()).append('\n');
                case "advance" -> house.advance(in.nextInt());
                case "times" -> {
                    StringBuilder line = new StringBuilder();
                    for (int time : house.times()) line.append(line.length() == 0 ? "" : " ").append(time);
                    out.append(line.length() == 0 ? "-" : line).append('\n');
                }
                default -> out.append(house.rings()).append('\n');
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
