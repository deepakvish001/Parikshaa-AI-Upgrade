import java.io.*;
import java.util.*;

class Coach {
    Coach(String name, int seats) {} // TODO

    List<String> describe() { return new ArrayList<>(); }

    String card() { return ""; }

    boolean change(String key, int value) { return false; }
}

class SleeperCoach extends Coach {
    SleeperCoach(String name, int seats, int berths) { super(name, seats); }

    @Override
    List<String> describe() { return new ArrayList<>(); }

    @Override
    boolean change(String key, int value) { return false; }
}

class AcCoach extends SleeperCoach {
    AcCoach(String name, int seats, int berths, int degrees) { super(name, seats, berths); }

    @Override
    List<String> describe() { return new ArrayList<>(); }

    @Override
    boolean change(String key, int value) { return false; }
}

// ---- The program around your classes. ----
class RoyalCoach extends AcCoach {
    private int lamps;

    RoyalCoach(String name, int seats, int berths, int degrees, int lamps) {
        super(name, seats, berths, degrees);
        this.lamps = lamps;
    }

    @Override
    List<String> describe() {
        List<String> lines = new ArrayList<>(super.describe());
        lines.add("lamps:" + lamps);
        return lines;
    }

    @Override
    boolean change(String key, int value) {
        if (!key.equals("lamps")) return super.change(key, value);
        if (value < 1 || value > 9) return false;
        lamps = value;
        return true;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Coach> train = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "coach" -> train.put(name, new Coach(name, in.nextInt()));
                case "sleeper" -> train.put(name, new SleeperCoach(name, in.nextInt(), in.nextInt()));
                case "ac" -> train.put(name, new AcCoach(name, in.nextInt(), in.nextInt(), in.nextInt()));
                case "royal" -> train.put(name,
                        new RoyalCoach(name, in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt()));
                case "change" -> out.append(train.get(name).change(in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "card" -> out.append(train.get(name).card()).append('\n');
                default -> {
                    List<String> got = train.get(name).describe();
                    out.append(String.join(" ", got)).append('\n');
                    got.clear();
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
