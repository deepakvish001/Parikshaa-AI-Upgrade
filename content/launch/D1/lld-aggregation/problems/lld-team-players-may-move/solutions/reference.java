import java.io.*;
import java.util.*;

class Player {
    private final String name;
    private int goals = 0;
    private Team team = null;

    Player(String name) { this.name = name; }

    String name() { return name; }

    void score(int n) { goals += n; }

    int goals() { return goals; }

    Team team() { return team; }

    void setTeam(Team team) { this.team = team; }
}

class Team {
    private final String name;
    private final int places;
    private final List<Player> players = new ArrayList<>();

    Team(String name, int places) {
        this.name = name;
        this.places = places;
    }

    String name() { return name; }

    boolean sign(Player player) {
        Team old = player.team();
        if (old == this || players.size() == places) return false;
        if (old != null) old.release(player);
        players.add(player);
        player.setTeam(this);
        return true;
    }

    boolean release(Player player) {
        if (player.team() != this) return false;
        players.remove(player);
        player.setTeam(null);
        return true;
    }

    List<String> players() {
        List<String> names = new ArrayList<>();
        for (Player player : players) names.add(player.name());
        return names;
    }

    int goals() {
        int sum = 0;
        for (Player player : players) sum += player.goals();
        return sum;
    }

    void disband() {
        for (Player player : players) player.setTeam(null);
        players.clear();
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Player> players = new HashMap<>();
        Map<String, Team> teams = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            String b = Set.of("team", "sign", "release", "score").contains(name) ? in.next() : "";
            Player player = players.get(name.equals("sign") || name.equals("release") ? b : a);
            Team team = teams.get(a);
            if (name.equals("player")) {
                if (player != null) out.append("taken\n");
                else players.put(a, new Player(a));
                continue;
            }
            if (name.equals("team")) {
                if (team != null) out.append("taken\n");
                else teams.put(a, new Team(a, Integer.parseInt(b)));
                continue;
            }
            boolean needsTeam = Set.of("sign", "release", "players", "goals", "disband").contains(name);
            boolean needsPlayer = Set.of("sign", "release", "score", "where", "scored").contains(name);
            if ((needsTeam && team == null) || (needsPlayer && player == null)) {
                out.append("unknown\n");
                continue;
            }
            switch (name) {
                case "sign" -> out.append(team.sign(player) ? "yes\n" : "no\n");
                case "release" -> out.append(team.release(player) ? "yes\n" : "no\n");
                case "score" -> player.score(Integer.parseInt(b));
                case "where" -> out.append(player.team() == null ? "free" : player.team().name()).append('\n');
                case "scored" -> out.append(player.goals()).append('\n');
                case "goals" -> out.append(team.goals()).append('\n');
                case "players" -> {
                    List<String> names = team.players();
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                    names.clear();
                }
                default -> {
                    team.disband();
                    teams.remove(a);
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
