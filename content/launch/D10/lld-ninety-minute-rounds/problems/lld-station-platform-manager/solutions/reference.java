import java.io.*;
import java.util.*;

interface Listener {
    void hear(String train, String text);
}

class Train {
    final String name;
    final int coaches;
    int arrival, departure;
    String platform = null;

    Train(String name, int coaches, int arrival, int departure) {
        this.name = name;
        this.coaches = coaches;
        this.arrival = arrival;
        this.departure = departure;
    }

    void shift(int minutes) {
        arrival += minutes;
        departure += minutes;
    }
}

class Station {
    private final int gap;
    private final Map<String, Integer> platforms = new LinkedHashMap<>();
    private final Map<String, Train> trains = new HashMap<>();
    private final List<Train> line = new ArrayList<>();
    private final List<Listener> listeners = new ArrayList<>();
    private List<String[]> texts = new ArrayList<>();

    Station(int gap) { this.gap = gap; }

    private List<Train> on(String platform) {
        List<Train> found = new ArrayList<>();
        for (Train t : trains.values()) if (platform.equals(t.platform)) found.add(t);
        found.sort(Comparator.comparing(t -> t.arrival));
        return found;
    }

    private void say(Train train, String text) { texts.add(new String[] {train.name, text}); }

    private boolean fits(Train t, String platform) {
        return t.coaches <= platforms.get(platform) && conflicts(platform, t.arrival, t.departure).isEmpty();
    }

    /** Try the platform it had, then all of them; else the end of the line. */
    private void seat(Train train) {
        String old = train.platform;
        boolean waited = line.remove(train);
        train.platform = null;
        if (old != null && fits(train, old)) train.platform = old;
        for (String name : platforms.keySet())
            if (train.platform == null && fits(train, name)) train.platform = name;
        if (train.platform == null) {
            line.add(train);
            if (!waited) say(train, "waits");
        } else if (!train.platform.equals(old)) {
            say(train, "platform " + train.platform);
        }
    }

    /** Every train in the line once; those that stay keep their order. */
    private void settle() {
        for (Train train : new ArrayList<>(line)) seat(train);
    }

    private void speak() {
        List<String[]> now = texts;
        texts = new ArrayList<>();
        for (String[] t : now) for (Listener listener : listeners) listener.hear(t[0], t[1]);
    }

    boolean addPlatform(String name, int coaches) {
        if (platforms.putIfAbsent(name, coaches) != null) return false;
        settle();
        speak();
        return true;
    }

    void addListener(Listener listener) { listeners.add(listener); }

    String plan(String name, int coaches, int arrival, int departure) {
        if (trains.containsKey(name)) return "known";
        Train train = new Train(name, coaches, arrival, departure);
        trains.put(name, train);
        seat(train);
        speak();
        return platformOf(name);
    }

    String delay(String name, int minutes) {
        Train train = trains.get(name);
        if (train == null) return "unknown";
        say(train, "late " + minutes);
        train.shift(minutes);
        seat(train);
        settle();
        speak();
        return platformOf(name);
    }

    boolean cancel(String name) {
        Train train = trains.remove(name);
        if (train == null) return false;
        line.remove(train);
        say(train, "cancelled");
        settle();
        speak();
        return true;
    }

    String platformOf(String name) {
        Train train = trains.get(name);
        if (train == null) return "unknown";
        return train.platform == null ? "wait" : train.platform;
    }

    List<String> board(String platform) {
        List<String> rows = new ArrayList<>();
        for (Train t : on(platform)) rows.add(t.name + ":" + t.arrival + "-" + t.departure);
        return rows;
    }

    List<String> conflicts(String platform, int arrival, int departure) {
        List<String> names = new ArrayList<>();
        for (Train t : on(platform))
            if (arrival < t.departure + gap && t.arrival < departure + gap) names.add(t.name);
        return names;
    }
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
