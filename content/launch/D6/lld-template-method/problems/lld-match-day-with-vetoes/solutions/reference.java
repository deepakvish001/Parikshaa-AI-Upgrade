import java.io.*;
import java.util.*;

class Table {
    private final Map<String, Integer> sums = new HashMap<>();

    void add(String team, int points) { sums.merge(team, points, Integer::sum); }

    int points(String team) { return sums.getOrDefault(team, 0); }
}

abstract class MatchDay {
    private final Table table;

    MatchDay(Table table) { this.table = table; }

    final String play(String home, String away, List<Integer> goals) {
        String result = decide(home, away, goals);
        announce(result);
        return result;
    }

    private String decide(String home, String away, List<Integer> goals) {
        if (!mayStart(home, away)) return "called-off";
        int h = 0, a = 0;
        for (int i = 0; i < goals.size(); i += 2) {
            if (!mayGoOn(i / 2 + 1, h, a)) return "abandoned";
            h += goals.get(i);
            a += goals.get(i + 1);
        }
        if (!accepts(h, a)) return "replay";
        if (h == a) {
            table.add(home, 1);
            table.add(away, 1);
        } else {
            table.add(h > a ? home : away, winPoints());
        }
        return h + "-" + a;
    }

    protected abstract int winPoints();

    protected boolean mayStart(String home, String away) { return true; }

    protected boolean mayGoOn(int part, int homeGoals, int awayGoals) { return true; }

    protected boolean accepts(int homeGoals, int awayGoals) { return true; }

    protected void announce(String result) {}
}

class LeagueDay extends MatchDay {
    LeagueDay(Table table) { super(table); }

    protected int winPoints() { return 3; }
}

class KnockoutDay extends MatchDay {
    KnockoutDay(Table table) { super(table); }

    protected int winPoints() { return 1; }

    protected boolean accepts(int homeGoals, int awayGoals) { return homeGoals != awayGoals; }
}

// ---- The program around your classes. ----
class LimitDay extends LeagueDay {
    private final List<String> told;
    private final int parts, gap;

    LimitDay(Table table, List<String> told, int parts, int gap) {
        super(table);
        this.told = told;
        this.parts = parts;
        this.gap = gap;
    }

    protected boolean mayGoOn(int part, int homeGoals, int awayGoals) {
        return part <= parts && Math.abs(homeGoals - awayGoals) < gap;
    }

    protected void announce(String result) { told.add(result); }
}

class GateDay extends KnockoutDay {
    private final List<String> told;
    private final String team;

    GateDay(Table table, List<String> told, String team) {
        super(table);
        this.told = told;
        this.team = team;
    }

    protected boolean mayStart(String home, String away) { return !team.equals(home) && !team.equals(away); }

    protected void announce(String result) { told.add(result); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> told = new ArrayList<>();
        Table table = new Table();
        MatchDay day = new LeagueDay(table);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "play" -> {
                    String home = in.next(), away = in.next();
                    List<Integer> goals = new ArrayList<>();
                    for (int n = 2 * in.nextInt(); n > 0; n--) goals.add(in.nextInt());
                    out.append(day.play(home, away, goals)).append('\n');
                }
                case "points" -> out.append(table.points(in.next())).append('\n');
                case "told" -> {
                    out.append(told.isEmpty() ? "-" : String.join(" ", told)).append('\n');
                    told.clear();
                }
                default -> {
                    switch (in.next()) {
                        case "league" -> day = new LeagueDay(table);
                        case "knockout" -> day = new KnockoutDay(table);
                        case "limit" -> day = new LimitDay(table, told, in.nextInt(), in.nextInt());
                        default -> day = new GateDay(table, told, in.next());
                    }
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
