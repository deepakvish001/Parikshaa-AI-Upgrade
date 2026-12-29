import java.io.*;
import java.util.*;

interface RiderRule {
    int cost(int steps, int done);
}

interface Log {
    void assigned(String order, String rider);
}

class Nearest implements RiderRule {
    public int cost(int steps, int done) { return 0; } // TODO
}

class FewestDone implements RiderRule {
    public int cost(int steps, int done) { return 0; }
}

class Dispatcher {
    Dispatcher(RiderRule rule, Log log) {}

    boolean addRider(String rider, int x, int y) { return false; }

    String order(String id, int fromX, int fromY, int toX, int toY) { return ""; }

    boolean delivered(String id) { return false; }

    boolean cancel(String id) { return false; }

    boolean rest(String rider) { return false; }

    boolean back(String rider) { return false; }

    void setRule(RiderRule rule) {}

    String status(String id) { return ""; }
}

// ---- The program around your classes. ----
class Mixed implements RiderRule {
    private final int weight;

    Mixed(int weight) { this.weight = weight; }

    public int cost(int steps, int done) { return steps + weight * done; }
}

class Diary implements Log {
    final List<String> entries = new ArrayList<>();

    public void assigned(String order, String rider) { entries.add(order + ">" + rider); }
}

public class Main {
    static String text(boolean b) { return b ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Diary diary = new Diary();
        Dispatcher desk = new Dispatcher(new Nearest(), diary);
        for (int q = in.nextInt(); q > 0; q--) {
            String said = null;
            switch (in.next()) {
                case "nearest" -> desk.setRule(new Nearest());
                case "fewest" -> desk.setRule(new FewestDone());
                case "mixed" -> desk.setRule(new Mixed(in.nextInt()));
                case "log" -> {
                    said = diary.entries.isEmpty() ? "-" : String.join(" ", diary.entries);
                    diary.entries.clear();
                }
                case "rider" -> said = text(desk.addRider(in.next(), in.nextInt(), in.nextInt()));
                case "order" -> said = desk.order(in.next(), in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt());
                case "delivered" -> said = text(desk.delivered(in.next()));
                case "cancel" -> said = text(desk.cancel(in.next()));
                case "rest" -> said = text(desk.rest(in.next()));
                case "back" -> said = text(desk.back(in.next()));
                default -> said = desk.status(in.next());
            }
            if (said != null) out.append(said).append('\n');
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
