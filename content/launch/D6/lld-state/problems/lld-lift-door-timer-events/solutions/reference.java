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

interface DoorState {
    String name();

    default void enter(LiftDoor door) {}

    default void call(LiftDoor door) {}

    default void close(LiftDoor door) {}

    default void block(LiftDoor door) {}

    default void clear(LiftDoor door) {}

    default void reset(LiftDoor door) {}

    default void timeUp(LiftDoor door) {}
}

class Closed implements DoorState {
    public String name() { return "closed"; }

    public void enter(LiftDoor door) { door.interrupted = 0; }

    public void call(LiftDoor door) { door.go(new Opening()); }
}

class Opening implements DoorState {
    public String name() { return "opening"; }

    public void enter(LiftDoor door) {
        door.motor.open();
        door.waitFor(door.travel);
    }

    public void timeUp(LiftDoor door) {
        door.motor.stop();
        if (door.interrupted >= 3) door.go(new Alarm());
        else door.standOpen();
    }
}

class Open implements DoorState {
    public String name() { return "open"; }

    public void enter(LiftDoor door) { door.waitFor(door.hold); }

    public void call(LiftDoor door) { door.waitFor(door.hold); }

    public void close(LiftDoor door) { door.go(new Closing()); }

    public void block(LiftDoor door) { door.go(new Held()); }

    public void timeUp(LiftDoor door) { door.go(new Closing()); }
}

class Held implements DoorState {
    public String name() { return "held"; }

    public void clear(LiftDoor door) { door.go(new Open()); }
}

class Closing implements DoorState {
    public String name() { return "closing"; }

    public void enter(LiftDoor door) {
        door.motor.close();
        door.waitFor(door.travel);
    }

    public void call(LiftDoor door) { door.go(new Opening()); }

    public void block(LiftDoor door) {
        door.interrupted++;
        door.go(new Opening());
    }

    public void timeUp(LiftDoor door) {
        door.motor.stop();
        door.go(new Closed());
    }
}

class Alarm implements DoorState {
    public String name() { return "alarm"; }

    public void reset(LiftDoor door) {
        door.interrupted = 0;
        door.standOpen();
    }
}

class LiftDoor {
    private static final int NONE = -1;

    // Open to the states of this door, which are in the same package.
    final Motor motor;
    final int travel, hold;
    int interrupted = 0;
    private final Timer timer;
    private boolean blocked = false;
    private int waited = NONE;
    private DoorState now;

    LiftDoor(Motor motor, Timer timer, int travel, int hold) {
        this.motor = motor;
        this.timer = timer;
        this.travel = travel;
        this.hold = hold;
        go(new Closed());
    }

    void go(DoorState state) {
        waited = NONE;
        now = state;
        state.enter(this);
    }

    void waitFor(int seconds) { waited = timer.after(seconds); }

    void standOpen() { go(blocked ? new Held() : new Open()); }

    void call() { now.call(this); }

    void close() { now.close(this); }

    void block() {
        blocked = true;
        now.block(this);
    }

    void clear() {
        blocked = false;
        now.clear(this);
    }

    void reset() { now.reset(this); }

    void timeUp(int number) {
        if (number == waited) now.timeUp(this);
    }

    String state() { return now.name(); }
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
