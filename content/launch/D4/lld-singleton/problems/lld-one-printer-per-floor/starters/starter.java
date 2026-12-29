import java.io.*;
import java.util.*;

class Printer {
    static Printer forFloor(int floor) { return new Printer(); } // TODO

    static boolean share(int floor, int other) { return false; }

    static List<Integer> floors() { return new ArrayList<>(); }

    static int made() { return 0; }

    int home() { return 0; }

    void add(String paper) {}

    String printNext() { return ""; }

    int waiting() { return 0; }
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
