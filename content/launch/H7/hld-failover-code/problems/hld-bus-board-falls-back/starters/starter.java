import java.io.*;
import java.util.*;

/** The tracking service did not answer. */
class TrackDown extends Exception {}

interface Tracker {
    int track(String stop) throws TrackDown;
}

/** What the board shows: the minutes and the mark. */
record Shown(int minutes, String mark) {}

class Board {
    private final Map<String, Integer> timetable;

    Board(Tracker tracker, Map<String, Integer> timetable, int fresh, int stale, int pause) {
        // TODO: keep what you need
        this.timetable = timetable;
    }

    Shown minutes(int now, String stop) {
        return new Shown(timetable.get(stop), "default");
    }
}

// ---- The program around your class. ----
class TestTracker implements Tracker {
    String stop, answer;
    int calls;

    public int track(String asked) throws TrackDown {
        calls++;
        if (!asked.equals(stop) || answer.equals("x")) throw new TrackDown();
        return Integer.parseInt(answer);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Map<String, Integer> timetable = new HashMap<>();
        for (String word : in.readLine().split(" ")) {
            String[] pair = word.split("=");
            timetable.put(pair[0], Integer.parseInt(pair[1]));
        }
        TestTracker tracker = new TestTracker();
        Board board = new Board(tracker, timetable, Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 2; i < q; i++) {
            String[] w = in.readLine().split(" ");
            tracker.stop = w[1];
            tracker.answer = w[2];
            tracker.calls = 0;
            Shown shown = board.minutes(Integer.parseInt(w[0]), w[1]);
            out.append(w[1] + " " + shown.minutes() + " " + shown.mark() + " " + tracker.calls + "\n");
        }
        System.out.print(out);
    }
}
