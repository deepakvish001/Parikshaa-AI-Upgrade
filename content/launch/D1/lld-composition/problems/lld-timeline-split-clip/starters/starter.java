import java.io.*;
import java.util.*;

interface Effect {
    long begin();

    long end();

    long levelAt(long second);

    void raise(long by);

    Effect piece(long from, long to);
}

class Steady implements Effect {
    Steady(long begin, long end, long level) {} // TODO

    public long begin() { return 0; }

    public long end() { return 0; }

    public long levelAt(long second) { return 0; }

    public void raise(long by) {}

    public Effect piece(long from, long to) { return null; }
}

class Fade implements Effect {
    Fade(long begin, long end, long level, long step) {}

    public long begin() { return 0; }

    public long end() { return 0; }

    public long levelAt(long second) { return 0; }

    public void raise(long by) {}

    public Effect piece(long from, long to) { return null; }
}

class Timeline {
    boolean addClip(String name, long length) { return false; }

    boolean addEffect(String clip, Effect effect) { return false; }

    boolean split(String name, long at, String second) { return false; }

    boolean boost(String name, long by) { return false; }

    boolean remove(String name) { return false; }

    long levelAt(long second) { return 0; }

    List<String> clips() { return new ArrayList<>(); }

    List<String> effects(String name) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Blink implements Effect {
    private final long begin, end, origin;
    private long level;

    Blink(long begin, long end, long level, long origin) {
        this.begin = begin;
        this.end = end;
        this.level = level;
        this.origin = origin;
    }

    public long begin() { return begin; }

    public long end() { return end; }

    public long levelAt(long second) {
        return second >= begin && second < end && (second - origin) % 2 == 0 ? level : 0;
    }

    public void raise(long by) { level += by; }

    public Effect piece(long from, long to) {
        long b = Math.max(begin, from), e = Math.min(end, to);
        return b < e ? new Blink(b - from, e - from, level, origin - from) : null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Timeline> films = new HashMap<>();
        Map<String, Effect> made = new HashMap<>();
        Timeline film = films.computeIfAbsent("main", k -> new Timeline());
        for (int q = in.nextInt(); q > 0; q--) {
            String answer = null;
            switch (in.next()) {
                case "open" -> film = films.computeIfAbsent(in.next(), k -> new Timeline());
                case "steady" -> made.put(in.next(), new Steady(in.nextLong(), in.nextLong(), in.nextLong()));
                case "fade" -> made.put(in.next(), new Fade(in.nextLong(), in.nextLong(), in.nextLong(), in.nextLong()));
                case "blink" -> {
                    String e = in.next();
                    long begin = in.nextLong();
                    made.put(e, new Blink(begin, in.nextLong(), in.nextLong(), begin));
                }
                case "raise" -> made.get(in.next()).raise(in.nextLong());
                case "level" -> answer = "" + film.levelAt(in.nextLong());
                case "clips" -> answer = String.join(" ", film.clips());
                case "effects" -> answer = String.join(" ", film.effects(in.next()));
                case "clip" -> answer = film.addClip(in.next(), in.nextLong()) ? "yes" : "no";
                case "put" -> answer = film.addEffect(in.next(), made.get(in.next())) ? "yes" : "no";
                case "split" -> answer = film.split(in.next(), in.nextLong(), in.next()) ? "yes" : "no";
                case "boost" -> answer = film.boost(in.next(), in.nextLong()) ? "yes" : "no";
                default -> answer = film.remove(in.next()) ? "yes" : "no";
            }
            if (answer != null) out.append(answer.isEmpty() ? "-" : answer).append('\n');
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
