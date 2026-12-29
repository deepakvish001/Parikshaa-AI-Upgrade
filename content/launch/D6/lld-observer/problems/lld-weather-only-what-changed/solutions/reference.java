import java.io.*;
import java.util.*;

class Change {
    final String part;
    final int value;

    Change(String part, int value) {
        this.part = part;
        this.value = value;
    }
}

interface Display {
    void update(List<Change> changes);
}

class Screen implements Display {
    private final Map<String, Integer> values = new TreeMap<>();

    public void update(List<Change> changes) {
        for (Change c : changes) values.put(c.part, c.value);
    }

    List<String> lines() {
        List<String> lines = new ArrayList<>();
        values.forEach((part, value) -> lines.add(part + "=" + value));
        return lines;
    }
}

class Station {
    private final Map<String, Integer> values = new HashMap<>();
    private final Map<Display, Set<String>> asked = new LinkedHashMap<>();

    void subscribe(Display display, List<String> parts) {
        asked.computeIfAbsent(display, k -> new HashSet<>()).addAll(parts);
    }

    void unsubscribe(Display display, List<String> parts) {
        Set<String> own = asked.get(display);
        if (own == null) return;
        parts.forEach(own::remove);
        if (own.isEmpty()) asked.remove(display);
    }

    int measure(Map<String, Integer> readings) {
        List<Change> changed = new ArrayList<>();
        for (String part : new TreeSet<>(readings.keySet())) {
            Integer now = readings.get(part);
            if (!now.equals(values.put(part, now))) changed.add(new Change(part, now));
        }
        int told = 0;
        for (Map.Entry<Display, Set<String>> e : asked.entrySet()) {
            List<Change> news = new ArrayList<>();
            for (Change c : changed) if (e.getValue().contains(c.part)) news.add(c);
            if (news.isEmpty()) continue;
            e.getKey().update(news);
            told++;
        }
        return told;
    }
}

// ---- The program around your classes. ----
class Tape implements Display {
    private final String name;
    private final List<String> log;

    Tape(String name, List<String> log) {
        this.name = name;
        this.log = log;
    }

    public void update(List<Change> changes) {
        StringJoiner text = new StringJoiner(",", name + "[", "]");
        for (Change c : changes) text.add(c.part + "=" + c.value);
        log.add(text.toString());
        changes.clear();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Station station = new Station();
        Map<String, Display> displays = new HashMap<>();
        List<String> log = new ArrayList<>(), parts = new ArrayList<>();
        Map<String, Integer> readings = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            if (command.equals("measure")) {
                for (int k = in.nextInt(); k > 0; k--) readings.put(in.next(), in.nextInt());
                log.clear();
                out.append(station.measure(readings));
                for (String line : log) out.append(' ').append(line);
                out.append('\n');
                readings.clear();
                continue;
            }
            String name = in.next();
            switch (command) {
                case "screen" -> displays.put(name, new Screen());
                case "tape" -> displays.put(name, new Tape(name, log));
                case "show" -> {
                    List<String> lines = ((Screen) displays.get(name)).lines();
                    out.append(lines.isEmpty() ? "-" : String.join(" ", lines)).append('\n');
                }
                default -> {
                    for (int k = in.nextInt(); k > 0; k--) parts.add(in.next());
                    if (command.equals("subscribe")) station.subscribe(displays.get(name), parts);
                    else station.unsubscribe(displays.get(name), parts);
                    parts.clear();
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
