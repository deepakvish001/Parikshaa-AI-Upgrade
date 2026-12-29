import java.io.*;
import java.util.*;

enum Status { SCHEDULED, PLAYING, EXTRA_TIME, SHOOTOUT, FINISHED, ABANDONED }

class Match {
    private final String home, away;
    private final boolean knockout;
    private final int[] goals = new int[2], shootout = new int[2];
    private Status status = Status.SCHEDULED;

    Match(String home, String away, boolean knockout) {
        this.home = home;
        this.away = away;
        this.knockout = knockout;
    }

    Status status() { return status; }

    List<Status> allowed() {
        boolean level = goals[0] == goals[1];
        List<Status> found = new ArrayList<>();
        switch (status) {
            case SCHEDULED -> found.add(Status.PLAYING);
            case PLAYING -> found.add(knockout && level ? Status.EXTRA_TIME : Status.FINISHED);
            case EXTRA_TIME -> found.add(level ? Status.SHOOTOUT : Status.FINISHED);
            case SHOOTOUT -> {
                if (shootout[0] != shootout[1]) found.add(Status.FINISHED);
            }
            default -> {
                return found;
            }
        }
        found.add(Status.ABANDONED);
        return found;
    }

    boolean moveTo(Status wanted) {
        if (!allowed().contains(wanted)) return false;
        status = wanted;
        return true;
    }

    boolean goal(String team) { return change(team, 1); }

    boolean cancelGoal(String team) { return change(team, -1); }

    String score() { return goals[0] + "-" + goals[1]; }

    String shootout() { return shootout[0] + "-" + shootout[1]; }

    String winner() {
        int[] deciding = goals[0] == goals[1] ? shootout : goals;
        if (status != Status.FINISHED || deciding[0] == deciding[1]) return "-";
        return deciding[0] > deciding[1] ? home : away;
    }

    private boolean change(String team, int by) {
        boolean running = status == Status.PLAYING || status == Status.EXTRA_TIME || status == Status.SHOOTOUT;
        if (!running || !(team.equals(home) || team.equals(away))) return false;
        int[] count = status == Status.SHOOTOUT ? shootout : goals;
        int side = team.equals(home) ? 0 : 1;
        if (count[side] + by < 0) return false;
        count[side] += by;
        return true;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Match> matches = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            Match match = matches.get(id);
            switch (command) {
                case "league", "knockout" ->
                    matches.put(id, new Match(in.next(), in.next(), command.equals("knockout")));
                case "show" -> out.append(match.status()).append(' ').append(match.score()).append(' ')
                    .append(match.shootout()).append(' ').append(match.winner()).append('\n');
                case "allowed" -> {
                    List<Status> got = match.allowed();
                    StringJoiner words = new StringJoiner(" ").setEmptyValue("-");
                    for (Status s : got) words.add(s.name());
                    out.append(words).append('\n');
                    got.clear();
                }
                case "move" -> out.append(match.moveTo(Status.valueOf(in.next())) ? "yes\n" : "no\n");
                case "goal" -> out.append(match.goal(in.next()) ? "yes\n" : "no\n");
                default -> out.append(match.cancelGoal(in.next()) ? "yes\n" : "no\n");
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
