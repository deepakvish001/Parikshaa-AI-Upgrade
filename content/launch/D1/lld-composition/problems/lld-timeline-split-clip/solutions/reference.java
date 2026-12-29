import java.io.*;
import java.util.*;

interface Effect {
    long begin();

    long end();

    long levelAt(long second);

    void raise(long by);

    Effect piece(long from, long to);
}

class Fade implements Effect {
    private final long begin, end, step;
    private long level;

    Fade(long begin, long end, long level, long step) {
        this.begin = begin;
        this.end = end;
        this.level = level;
        this.step = step;
    }

    public long begin() { return begin; }

    public long end() { return end; }

    public long levelAt(long second) {
        return second < begin || second >= end ? 0 : level + step * (second - begin);
    }

    public void raise(long by) { level += by; }

    public Effect piece(long from, long to) {
        long b = Math.max(begin, from), e = Math.min(end, to);
        return b < e ? new Fade(b - from, e - from, levelAt(b), step) : null;
    }
}

class Steady extends Fade {
    Steady(long begin, long end, long level) { super(begin, end, level, 0); }
}

class Clip {
    final String name;
    private long length;
    private List<Effect> effects;

    Clip(String name, long length, List<Effect> effects) {
        this.name = name;
        this.length = length;
        this.effects = effects;
    }

    long length() { return length; }

    List<Effect> effects() { return effects; }

    void add(Effect effect) { effects.add(effect.piece(0, length)); }

    private List<Effect> pieces(long from, long to) {
        List<Effect> parts = new ArrayList<>();
        for (Effect e : effects) {
            Effect part = e.piece(from, to);
            if (part != null) parts.add(part);
        }
        return parts;
    }

    Clip cut(long at, String second) {
        Clip rest = new Clip(second, length - at, pieces(at, length));
        effects = pieces(0, at);
        length = at;
        return rest;
    }
}

class Timeline {
    private final List<Clip> clips = new ArrayList<>();

    private Clip find(String name) {
        for (Clip c : clips) if (c.name.equals(name)) return c;
        return null;
    }

    boolean addClip(String name, long length) {
        return find(name) == null && clips.add(new Clip(name, length, new ArrayList<>()));
    }

    boolean addEffect(String clip, Effect effect) {
        Clip c = find(clip);
        if (c == null || effect.end() > c.length()) return false;
        c.add(effect);
        return true;
    }

    boolean split(String name, long at, String second) {
        Clip c = find(name);
        if (c == null || at <= 0 || at >= c.length() || find(second) != null) return false;
        clips.add(clips.indexOf(c) + 1, c.cut(at, second));
        return true;
    }

    boolean boost(String name, long by) {
        Clip c = find(name);
        if (c == null) return false;
        for (Effect e : c.effects()) e.raise(by);
        return true;
    }

    boolean remove(String name) { return clips.removeIf(c -> c.name.equals(name)); }

    long levelAt(long second) {
        for (Clip c : clips) {
            if (second < c.length()) {
                long sum = 0;
                for (Effect e : c.effects()) sum += e.levelAt(second);
                return sum;
            }
            second -= c.length();
        }
        return 0;
    }

    List<String> clips() {
        List<String> texts = new ArrayList<>();
        long start = 0;
        for (Clip c : clips) {
            texts.add(c.name + ":" + start + "-" + (start + c.length()));
            start += c.length();
        }
        return texts;
    }

    List<String> effects(String name) {
        List<String> texts = new ArrayList<>();
        Clip c = find(name);
        if (c != null) for (Effect e : c.effects()) texts.add(e.begin() + "-" + e.end());
        return texts;
    }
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
