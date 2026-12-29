import java.io.*;
import java.util.*;

interface Motor {
    void open();

    void close();

    void stop();
}

interface Timer {
    int after(int seconds);
}

class LiftDoor {
    LiftDoor(Motor motor, Timer timer, int travel, int hold) {} // TODO: the door, and a class for each state

    void call() {}

    void close() {}

    void block() {}

    void clear() {}

    void reset() {}

    void timeUp(int number) {}

    String state() { return ""; }
}

// ---- The program around your classes. ----
class World {
    int time = 0, number = 0;
    final PriorityQueue<int[]> timers = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
    final Map<Integer, String> owner = new HashMap<>();
    final Map<String, LiftDoor> doors = new HashMap<>();

    void pass(int seconds) {
        int end = time + seconds;
        while (!timers.isEmpty() && timers.peek()[0] <= end) {
            int[] first = timers.poll();
            time = first[0];
            doors.get(owner.get(first[1])).timeUp(first[1]);
        }
        time = end;
    }

    Timer timerOf(String who) {
        return seconds -> {
            timers.add(new int[] {time + seconds, ++number});
            owner.put(number, who);
            return number;
        };
    }
}

class LoggedMotor implements Motor {
    private final World world;
    final List<String> log = new ArrayList<>();

    LoggedMotor(World world) { this.world = world; }

    public void open() { log.add("open@" + world.time); }

    public void close() { log.add("close@" + world.time); }

    public void stop() { log.add("stop@" + world.time); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        World world = new World();
        Map<String, LoggedMotor> motors = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            LiftDoor door = world.doors.get(who);
            switch (name) {
                case "door" -> {
                    LoggedMotor motor = new LoggedMotor(world);
                    motors.put(who, motor);
                    world.doors.put(who, new LiftDoor(motor, world.timerOf(who), in.nextInt(), in.nextInt()));
                }
                case "wait" -> world.pass(Integer.parseInt(who));
                case "motor" -> {
                    List<String> log = motors.get(who).log;
                    out.append(log.isEmpty() ? "-" : String.join(" ", log)).append('\n');
                    log.clear();
                }
                case "state" -> out.append(door.state()).append('\n');
                case "call" -> door.call();
                case "close" -> door.close();
                case "block" -> door.block();
                case "clear" -> door.clear();
                default -> door.reset();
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
