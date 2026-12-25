import java.io.*;
import java.util.*;

sealed interface Shot permits Talk, Fight, Song, Retake {
    long cost();
}

record Talk(int pages) implements Shot {
    public long cost() {
        return 375L * pages;
    }
}

record Fight(int people, int minutes) implements Shot {
    public long cost() {
        return 150L * people * minutes + 2000;
    }
}

record Song(int minutes, boolean rain) implements Shot {
    public long cost() {
        return 900L * minutes + (rain ? 5000 : 0);
    }
}

record Retake(Shot of) implements Shot {
    public long cost() {
        return (of.cost() + 1) / 2;
    }
}

class Diary {
    private final List<Shot> shots = new ArrayList<>();
    private final Map<String, Long> sums = new HashMap<>();

    void add(Shot s) {
        shots.add(s);
        sums.merge(kindOf(s), s.cost(), Long::sum);
        sums.merge("all", s.cost(), Long::sum);
    }

    static String kindOf(Shot s) {
        if (s instanceof Talk) return "talk";
        if (s instanceof Fight) return "fight";
        if (s instanceof Song) return "song";
        return "retake";
    }

    int size() {
        return shots.size();
    }

    Shot get(int number) {
        return shots.get(number - 1);
    }

    long total(String kind) {
        long sum = 0;
        for (Shot s : shots)
            if (kind.equals("all") || kindOf(s).equals(kind)) sum += s.cost();
        return sum;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        if (!Shot.class.isInterface() || !Shot.class.isSealed()) {
            System.out.println("Shot is not sealed");
            return;
        }
        In in = new In();
        int q = in.nextInt();
        Diary diary = new Diary();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("total")) {
                out.append(diary.total(in.next())).append('\n');
                continue;
            }
            Shot shot = null;
            if (cmd.equals("talk")) {
                shot = new Talk(in.nextInt());
            } else if (cmd.equals("fight")) {
                int people = in.nextInt();
                shot = new Fight(people, in.nextInt());
            } else if (cmd.equals("song")) {
                int minutes = in.nextInt();
                shot = new Song(minutes, in.nextInt() == 1);
            } else {
                int j = in.nextInt();
                if (j <= diary.size() && !(diary.get(j) instanceof Retake)) shot = new Retake(diary.get(j));
            }
            if (shot == null) {
                out.append("no\n");
            } else {
                diary.add(shot);
                out.append(shot.cost()).append('\n');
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
