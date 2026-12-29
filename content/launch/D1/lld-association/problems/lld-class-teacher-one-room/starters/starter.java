import java.io.*;
import java.util.*;

class Teacher {
    Teacher(String name) {} // TODO

    String name() { return ""; }

    Room room() { return null; }

    boolean take(Room room) { return false; }

    boolean leave() { return false; }
}

class Room {
    Room(String name) {}

    String name() { return ""; }

    Teacher teacher() { return null; }

    boolean assign(Teacher teacher) { return false; }

    boolean clear() { return false; }
}

// ---- The program around your classes. ----
public class Main {
    static final Map<String, Teacher> teachers = new HashMap<>();
    static final Map<String, Room> rooms = new HashMap<>();

    static Teacher teacher(String name) { return teachers.computeIfAbsent(name, Teacher::new); }

    static Room room(String name) { return rooms.computeIfAbsent(name, Room::new); }

    static String word(boolean done) { return done ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), a = in.next();
            switch (what) {
                case "take" -> out.append(word(teacher(a).take(room(in.next()))));
                case "assign" -> out.append(word(room(a).assign(teacher(in.next()))));
                case "leave" -> out.append(word(teacher(a).leave()));
                case "clear" -> out.append(word(room(a).clear()));
                case "room" -> {
                    Room r = teacher(a).room();
                    out.append(r == null ? "-" : r.name());
                }
                default -> {
                    Teacher t = room(a).teacher();
                    out.append(t == null ? "-" : t.name());
                }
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
