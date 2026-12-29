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
    private final int runs;

    Hit(int runs) { this.runs = runs; }

    int teamRuns() { return runs; }

    int batterRuns() { return runs; }

    int ran() { return runs == 4 || runs == 6 ? 0 : runs; }
}

class Wide extends Ball {
    private final int ran;

    Wide(int ran) { this.ran = ran; }

    int teamRuns() { return 1 + ran; }

    int ran() { return ran; }

    boolean counts() { return false; }
}

class NoBall extends Hit {
    NoBall(int runs) { super(runs); }

    int teamRuns() { return 1 + super.teamRuns(); }

    boolean counts() { return false; }
}

class Byes extends Ball {
    private final int ran;

    Byes(int ran) { this.ran = ran; }

    int teamRuns() { return ran; }

    int ran() { return ran; }
}

class Out extends Ball {
    int teamRuns() { return 0; }

    boolean isOut() { return true; }
}

class Innings {
    private static final int BALLS_IN_OVER = 6;
    private final List<String> players;
    private final int overs, target;
    private final List<Ball> balls = new ArrayList<>();
    private int[] made;
    private int runs, wickets, counted, facing, other, next;

    Innings(List<String> players, int overs, int target) {
        this.players = new ArrayList<>(players);
        this.overs = overs;
        this.target = target;
        start();
    }

    boolean bowl(Ball ball) {
        if (!result().equals("playing")) return false;
        balls.add(ball);
        apply(ball);
        return true;
    }

    boolean undo() {
        if (balls.isEmpty()) return false;
        balls.remove(balls.size() - 1);
        start();
        for (Ball ball : balls) apply(ball);
        return true;
    }

    String result() {
        if (target > 0 && runs >= target) return "target";
        if (wickets == players.size() - 1) return "all-out";
        return counted == overs * BALLS_IN_OVER ? "overs-done" : "playing";
    }

    String score() {
        return runs + "/" + wickets + " " + counted / BALLS_IN_OVER + "." + counted % BALLS_IN_OVER;
    }

    List<String> batting() {
        List<String> names = new ArrayList<>();
        if (facing < players.size()) names.add(players.get(facing));
        if (other < players.size()) names.add(players.get(other));
        return names;
    }

    int runsOf(String player) {
        int at = players.indexOf(player);
        return at < 0 ? -1 : made[at];
    }

    int extras() { return runs - Arrays.stream(made).sum(); }

    private void start() {
        runs = wickets = counted = 0;
        made = new int[players.size()];
        facing = 0;
        other = 1;
        next = 2;
    }

    private void changeEnds() {
        int was = facing;
        facing = other;
        other = was;
    }

    private void apply(Ball ball) {
        int faced = facing;
        runs += ball.teamRuns();
        made[faced] += ball.batterRuns();
        if (ball.ran() % 2 == 1) changeEnds();
        if (ball.isOut()) {
            wickets++;
            if (facing == faced) facing = next;
            else other = next;
            next++;
        }
        if (ball.counts() && ++counted % BALLS_IN_OVER == 0) changeEnds();
    }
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
