import java.io.*;
import java.util.*;

interface Listener {
    void hear(String train, String text);
}

class Station {
    Station(int gap) {} // TODO

    boolean addPlatform(String name, int coaches) { return false; }

    void addListener(Listener listener) {}

    String plan(String train, int coaches, int arrival, int departure) { return ""; }

    String delay(String train, int minutes) { return ""; }

    boolean cancel(String train) { return false; }

    String platformOf(String train) { return ""; }

    List<String> board(String platform) { return new ArrayList<>(); }

    List<String> conflicts(String platform, int arrival, int departure) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Speaker implements Listener {
    private final String name;
    private final StringBuilder out;

    Speaker(String name, StringBuilder out) {
        this.name = name;
        this.out = out;
    }

    public void hear(String train, String text) {
        out.append(name).append(": ").append(train).append(' ').append(text).append('\n');
    }
}

class Screen implements Listener {
    private final String name;
    private final Station station;
    private final StringBuilder out;

    Screen(String name, Station station, StringBuilder out) {
        this.name = name;
        this.station = station;
        this.out = out;
    }

    public void hear(String train, String text) {
        out.append(name).append(": ").append(train).append(" at ").append(station.platformOf(train)).append('\n');
    }
}

public class Main {
    static String say(boolean b) { return b ? "yes" : "no"; }

    static String say(List<String> rows) { return rows.isEmpty() ? "-" : String.join(" ", rows); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Station station = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next(), r = null;
            switch (name) {
                case "station" -> station = new Station(Integer.parseInt(a));
                case "speaker" -> station.addListener(new Speaker(a, out));
                case "screen" -> station.addListener(new Screen(a, station, out));
                case "platform" -> r = say(station.addPlatform(a, in.nextInt()));
                case "plan" -> r = station.plan(a, in.nextInt(), in.nextInt(), in.nextInt());
                case "delay" -> r = station.delay(a, in.nextInt());
                case "cancel" -> r = say(station.cancel(a));
                case "where" -> r = station.platformOf(a);
                case "board" -> r = say(station.board(a));
                default -> r = say(station.conflicts(a, in.nextInt(), in.nextInt()));
            }
            if (r != null) out.append(r).append('\n');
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
