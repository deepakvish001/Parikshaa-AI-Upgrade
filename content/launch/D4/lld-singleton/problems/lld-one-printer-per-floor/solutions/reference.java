import java.io.*;
import java.util.*;

class Printer {
    private static final Map<Integer, Printer> byFloor = new TreeMap<>();
    private static int made = 0;

    private final int home;
    private final Deque<String> papers = new ArrayDeque<>();

    private Printer(int home) {
        this.home = home;
        made++;
    }

    static Printer forFloor(int floor) {
        if (!isFloor(floor)) return null;
        if (!byFloor.containsKey(floor)) byFloor.put(floor, new Printer(floor));
        return byFloor.get(floor);
    }

    static boolean share(int floor, int other) {
        if (!isFloor(floor) || !isFloor(other)) return false;
        if (floor == other || byFloor.containsKey(floor)) return false;
        byFloor.put(floor, forFloor(other));
        return true;
    }

    static List<Integer> floors() { return new ArrayList<>(byFloor.keySet()); }

    static int made() { return made; }

    private static boolean isFloor(int floor) { return 1 <= floor && floor <= 30; }

    int home() { return home; }

    void add(String paper) { papers.addLast(paper); }

    String printNext() { return papers.isEmpty() ? "-" : papers.removeFirst(); }

    int waiting() { return papers.size(); }
}

// ---- The program around your classes. ----
public class Main {
    private static String run(In in) throws IOException {
        String name = in.next();
        if (name.equals("floors")) {
            List<Integer> floors = Printer.floors();
            StringJoiner text = new StringJoiner(" ");
            for (int f : floors) text.add("" + f);
            floors.clear();
            return text.length() == 0 ? "-" : text.toString();
        }
        if (name.equals("made")) return "" + Printer.made();
        int floor = in.nextInt();
        if (name.equals("share")) return Printer.share(floor, in.nextInt()) ? "yes" : "no";
        Printer printer = Printer.forFloor(floor);
        if (name.equals("same")) {
            Printer second = Printer.forFloor(in.nextInt());
            return printer == null || second == null ? "no-floor" : printer == second ? "yes" : "no";
        }
        String paper = name.equals("add") ? in.next() : "";
        if (printer == null) return "no-floor";
        switch (name) {
            case "add":
                printer.add(paper);
                return null;
            case "next":
                return printer.printNext();
            case "waiting":
                return "" + printer.waiting();
            default:
                return "" + printer.home();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int q = in.nextInt(); q > 0; q--) {
            String text = run(in);
            if (text != null) out.append(text).append('\n');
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
