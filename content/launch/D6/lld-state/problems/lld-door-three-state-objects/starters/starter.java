import java.io.*;
import java.util.*;

interface DoorState {
    String name();

    default DoorState open() { return null; }

    default DoorState close() { return null; }

    default DoorState lock() { return null; }

    default DoorState unlock() { return null; }
}

class OpenState implements DoorState {
    public String name() { return ""; } // TODO: the name and the allowed actions
}

class ClosedState implements DoorState {
    public String name() { return ""; }
}

class LockedState implements DoorState {
    public String name() { return ""; }
}

class Door {
    Door(DoorState start) {}

    boolean open() { return false; }

    boolean close() { return false; }

    boolean lock() { return false; }

    boolean unlock() { return false; }

    String state() { return ""; }
}

// ---- The program around your classes. ----
class JammedState implements DoorState {
    private int pulls;

    JammedState(int pulls) { this.pulls = pulls; }

    public String name() { return "jammed"; }

    public DoorState open() { return --pulls == 0 ? new OpenState() : null; }
}

public class Main {
    static DoorState start(String kind) {
        return switch (kind) {
            case "open" -> new OpenState();
            case "closed" -> new ClosedState();
            default -> new LockedState();
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Door> doors = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            Door door = doors.get(who);
            switch (name) {
                case "door" -> doors.put(who, new Door(start(in.next())));
                case "jammed" -> doors.put(who, new Door(new JammedState(in.nextInt())));
                case "open" -> out.append(door.open() ? "yes\n" : "no\n");
                case "close" -> out.append(door.close() ? "yes\n" : "no\n");
                case "lock" -> out.append(door.lock() ? "yes\n" : "no\n");
                case "unlock" -> out.append(door.unlock() ? "yes\n" : "no\n");
                default -> out.append(door.state()).append('\n');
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
