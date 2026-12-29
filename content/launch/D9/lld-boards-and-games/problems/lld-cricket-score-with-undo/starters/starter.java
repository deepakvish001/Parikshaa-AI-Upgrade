import java.io.*;
import java.util.*;

abstract class Ball {
    abstract int teamRuns();

    int batterRuns() { return 0; }

    int ran() { return 0; }

    boolean counts() { return true; }

    boolean isOut() { return false; }
}

class Hit extends Ball {
    Hit(int runs) {} // TODO

    int teamRuns() { return 0; }
}

class Wide extends Ball {
    Wide(int ran) {}

    int teamRuns() { return 0; }
}

class NoBall extends Ball {
    NoBall(int runs) {}

    int teamRuns() { return 0; }
}

class Byes extends Ball {
    Byes(int ran) {}

    int teamRuns() { return 0; }
}

class Out extends Ball {
    int teamRuns() { return 0; }
}

class Innings {
    Innings(List<String> players, int overs, int target) {}

    boolean bowl(Ball ball) { return false; }

    boolean undo() { return false; }

    String result() { return ""; }

    String score() { return ""; }

    List<String> batting() { return new ArrayList<>(); }

    int runsOf(String player) { return 0; }

    int extras() { return 0; }
}

// ---- The program around your classes. ----
class RunOut extends Ball {
    private final int times;

    RunOut(int times) { this.times = times; }

    int teamRuns() { return times; }

    int batterRuns() { return times; }

    int ran() { return times; }

    boolean isOut() { return true; }
}

class Penalty extends Ball {
    int teamRuns() { return 5; }

    boolean counts() { return false; }
}

public class Main {
    static Ball make(String kind, In in) throws IOException {
        return switch (kind) {
            case "hit" -> new Hit(in.nextInt());
            case "wide" -> new Wide(in.nextInt());
            case "noball" -> new NoBall(in.nextInt());
            case "byes" -> new Byes(in.nextInt());
            case "out" -> new Out();
            case "runout" -> new RunOut(in.nextInt());
            default -> new Penalty();
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<List<String>> lists = new ArrayList<>();
        Innings[] games = new Innings[2];
        for (int i = 0; i < 2; i++) {
            lists.add(new ArrayList<>(List.of("asha", "ravi")));
            games[i] = new Innings(lists.get(i), 1, 0);
        }
        int now = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            Innings game = games[now];
            String name = in.next();
            switch (name) {
                case "new" -> {
                    int overs = in.nextInt(), target = in.nextInt(), n = in.nextInt();
                    List<String> names = new ArrayList<>();
                    while (n-- > 0) names.add(in.next());
                    lists.set(now, names);
                    games[now] = new Innings(names, overs, target);
                }
                case "other" -> now = 1 - now;
                case "late" -> lists.get(now).add(in.next());
                case "undo" -> out.append(game.undo() ? "undone\n" : "nothing\n");
                case "result" -> out.append(game.result()).append('\n');
                case "score" -> out.append(game.score()).append('\n');
                case "batting" -> out.append(String.join(" ", game.batting())).append('\n');
                case "runs" -> out.append(game.runsOf(in.next())).append('\n');
                case "extras" -> out.append(game.extras()).append('\n');
                default -> {
                    if (!game.bowl(make(name, in))) out.append("refused\n");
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
