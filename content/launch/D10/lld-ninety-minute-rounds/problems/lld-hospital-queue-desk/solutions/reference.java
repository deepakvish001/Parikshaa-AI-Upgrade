import java.io.*;
import java.util.*;

interface Board {
    void show(String department, String token);
}

class Department {
    private final String name;
    private final Map<String, String> urgent = new LinkedHashMap<>(), normal = new LinkedHashMap<>();
    private int given = 0;

    Department(String name) { this.name = name; }

    String join(String patient, boolean isUrgent) {
        String token = name + "-" + ++given;
        (isUrgent ? urgent : normal).put(patient, token);
        return token;
    }

    boolean makeUrgent(String patient) {
        if (urgent.containsKey(patient)) return false;
        urgent.put(patient, normal.remove(patient));
        return true;
    }

    /** Takes the patient out; true when it was an emergency. */
    boolean drop(String patient) {
        normal.remove(patient);
        return urgent.remove(patient) != null;
    }

    String firstPatient() {
        for (String patient : urgent.keySet()) return patient;
        for (String patient : normal.keySet()) return patient;
        return null;
    }

    List<String> tokens() {
        List<String> tokens = new ArrayList<>(urgent.values());
        tokens.addAll(normal.values());
        return tokens;
    }
}

class QueueDesk {
    private final Board board;
    private final Map<String, Department> departments = new HashMap<>();
    private final Map<String, Department> place = new HashMap<>();

    QueueDesk(Board board) { this.board = board; }

    boolean addDepartment(String name) { return departments.putIfAbsent(name, new Department(name)) == null; }

    String arrive(String department, String patient) {
        if (!departments.containsKey(department) || place.containsKey(patient)) return "none";
        return join(departments.get(department), patient, false);
    }

    private String join(Department department, String patient, boolean urgent) {
        place.put(patient, department);
        return department.join(patient, urgent);
    }

    boolean emergency(String patient) {
        return place.containsKey(patient) && place.get(patient).makeUrgent(patient);
    }

    String move(String patient, String department) {
        Department from = place.get(patient), to = departments.get(department);
        if (from == null || to == null || from == to) return "none";
        return join(to, patient, from.drop(patient));
    }

    boolean leave(String patient) {
        Department department = place.remove(patient);
        if (department == null) return false;
        department.drop(patient);
        return true;
    }

    String callNext(String department) {
        List<String> tokens = waiting(department);
        if (tokens.isEmpty()) return "none";
        leave(departments.get(department).firstPatient());
        board.show(department, tokens.get(0));
        return tokens.get(0);
    }

    List<String> waiting(String department) {
        return departments.containsKey(department) ? departments.get(department).tokens() : new ArrayList<>();
    }
}

// ---- The program around your classes. ----
class WallBoard implements Board {
    final List<String> shown = new ArrayList<>();

    public void show(String department, String token) { shown.add(department + ":" + token); }
}

public class Main {
    static String text(boolean b) { return b ? "yes" : "no"; }

    static String text(List<String> list) {
        String words = list.isEmpty() ? "-" : String.join(" ", list);
        if (!list.isEmpty()) list.clear();
        return words;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        WallBoard[] boards = {new WallBoard(), new WallBoard()};
        QueueDesk[] desks = {new QueueDesk(boards[0]), new QueueDesk(boards[1])};
        int k = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("hospital")) {
                k = in.nextInt() - 1;
                continue;
            }
            QueueDesk desk = desks[k];
            out.append(switch (name) {
                case "dept" -> text(desk.addDepartment(in.next()));
                case "arrive" -> desk.arrive(in.next(), in.next());
                case "emergency" -> text(desk.emergency(in.next()));
                case "move" -> desk.move(in.next(), in.next());
                case "leave" -> text(desk.leave(in.next()));
                case "next" -> desk.callNext(in.next());
                case "waiting" -> text(desk.waiting(in.next()));
                default -> text(boards[k].shown);
            }).append('\n');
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
