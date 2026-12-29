import java.io.*;
import java.util.*;

class LiftView {
    final int id, floor;
    final List<Integer> stops;

    LiftView(int id, int floor, List<Integer> stops) {
        this.id = id;
        this.floor = floor;
        this.stops = stops;
    }
}

interface Dispatcher {
    int choose(int floor, List<LiftView> views);
}

class NearestLift implements Dispatcher {
    public int choose(int floor, List<LiftView> views) { return 0; } // TODO
}

class LeastBusy implements Dispatcher {
    public int choose(int floor, List<LiftView> views) { return 0; }
}

class LiftBank {
    LiftBank(int count, int top, Dispatcher dispatcher) {}

    void setDispatcher(Dispatcher dispatcher) {}

    int call(int floor) { return 0; }

    List<Integer> tick() { return new ArrayList<>(); }

    List<Integer> takeOut(int id) { return new ArrayList<>(); }

    boolean putBack(int id) { return false; }

    List<LiftView> views() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Turns implements Dispatcher {
    private int last = 0;

    public int choose(int floor, List<LiftView> views) {
        int next = views.get(0).id;
        for (int i = views.size() - 1; i >= 0; i--) if (views.get(i).id > last) next = views.get(i).id;
        return last = next;
    }
}

class Last implements Dispatcher {
    public int choose(int floor, List<LiftView> views) {
        int id = views.get(views.size() - 1).id;
        for (LiftView v : views) v.stops.clear();
        views.clear();
        return id;
    }
}

class Fixed implements Dispatcher {
    private final int id;

    Fixed(int id) { this.id = id; }

    public int choose(int floor, List<LiftView> views) { return id; }
}

public class Main {
    static String text(List<?> items, String between) {
        StringJoiner line = new StringJoiner(between).setEmptyValue("-");
        for (Object x : items) line.add(x.toString());
        return line.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        LiftBank bank = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "bank" -> bank = new LiftBank(in.nextInt(), in.nextInt(), new NearestLift());
                case "rule" -> bank.setDispatcher(switch (in.next()) {
                    case "nearest" -> new NearestLift();
                    case "busy" -> new LeastBusy();
                    case "turns" -> new Turns();
                    case "last" -> new Last();
                    default -> new Fixed(in.nextInt());
                });
                case "call" -> out.append(bank.call(in.nextInt())).append('\n');
                case "tick" -> {
                    List<Integer> done = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) done.addAll(bank.tick());
                    out.append(text(done, " ")).append('\n');
                }
                case "out" -> out.append(text(bank.takeOut(in.nextInt()), " ")).append('\n');
                case "back" -> out.append(bank.putBack(in.nextInt()) ? "yes\n" : "no\n");
                default -> {
                    List<LiftView> views = bank.views();
                    List<String> items = new ArrayList<>();
                    for (LiftView v : views) {
                        items.add(v.id + "@" + v.floor + ":" + text(v.stops, ","));
                        v.stops.clear();
                    }
                    views.clear();
                    out.append(text(items, " ")).append('\n');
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
