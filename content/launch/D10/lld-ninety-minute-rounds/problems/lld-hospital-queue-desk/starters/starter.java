import java.io.*;
import java.util.*;

interface Board {
    void show(String department, String token);
}

class QueueDesk {
    QueueDesk(Board board) {} // TODO

    boolean addDepartment(String name) { return false; }

    String arrive(String department, String patient) { return ""; }

    boolean emergency(String patient) { return false; }

    String move(String patient, String department) { return ""; }

    boolean leave(String patient) { return false; }

    String callNext(String department) { return ""; }

    List<String> waiting(String department) { return new ArrayList<>(); }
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
