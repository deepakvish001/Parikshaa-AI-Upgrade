import java.io.*;
import java.util.*;

interface Track {
    int seconds();

    int noteAt(int second);
}

class PlainTrack implements Track {
    private final List<Integer> notes;

    PlainTrack(List<Integer> notes) { this.notes = List.copyOf(notes); }

    public int seconds() { return notes.size(); }

    public int noteAt(int second) { return notes.get(second); }
}

class RunTrack implements Track {
    private final List<Integer> packed;

    RunTrack(List<Integer> packed) { this.packed = List.copyOf(packed); }

    public int seconds() {
        int sum = 0;
        for (int i = 1; i < packed.size(); i += 2) sum += packed.get(i);
        return sum;
    }

    public int noteAt(int second) {
        int i = 0;
        for (; second >= packed.get(i + 1); i += 2) second -= packed.get(i + 1);
        return packed.get(i);
    }
}

class StepTrack implements Track {
    private final int first;
    private final List<Integer> steps;

    StepTrack(int first, List<Integer> steps) {
        this.first = first;
        this.steps = List.copyOf(steps);
    }

    public int seconds() { return 1 + steps.size(); }

    public int noteAt(int second) {
        int note = first;
        for (int step : steps.subList(0, second)) note += step;
        return note;
    }
}

class Player {
    private Track track;
    private int place = 0;

    void load(Track track) {
        this.track = track;
        place = 0;
    }

    List<Integer> play(int count) {
        List<Integer> notes = new ArrayList<>();
        for (int k = Math.min(count, left()); k > 0; k--) notes.add(track.noteAt(place++));
        return notes;
    }

    int left() { return track == null ? 0 : track.seconds() - place; }

    void rewind() { place = 0; }
}

// ---- The program around your classes. ----
class LoopTrack implements Track {
    private final Track track;
    private final int times;

    LoopTrack(Track track, int times) {
        this.track = track;
        this.times = times;
    }

    public int seconds() { return track.seconds() * times; }

    public int noteAt(int second) { return track.noteAt(second % track.seconds()); }
}

public class Main {
    static List<Integer> numbers(String[] w, int from) {
        List<Integer> list = new ArrayList<>();
        for (int i = from; i < w.length; i++) list.add(Integer.parseInt(w[i]));
        return list;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, Track> shelf = new HashMap<>();
        Map<String, Player> players = Map.of("1", new Player(), "2", new Player());
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().trim().split(" ");
            switch (w[0]) {
                case "plain" -> shelf.put(w[1], new PlainTrack(numbers(w, 2)));
                case "runs" -> shelf.put(w[1], new RunTrack(numbers(w, 2)));
                case "steps" -> shelf.put(w[1], new StepTrack(Integer.parseInt(w[2]), numbers(w, 3)));
                case "loop" -> shelf.put(w[1], new LoopTrack(shelf.get(w[2]), Integer.parseInt(w[3])));
                case "load" -> players.get(w[1]).load(shelf.get(w[2]));
                case "rewind" -> players.get(w[1]).rewind();
                case "left" -> out.append(players.get(w[1]).left()).append('\n');
                default -> {
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    for (int note : players.get(w[1]).play(Integer.parseInt(w[2]))) line.add("" + note);
                    out.append(line).append('\n');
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
