import java.io.*;
import java.util.*;

class Player {
    Player(String name) {} // TODO

    String name() { return ""; }

    void score(int n) {}

    int goals() { return 0; }

    Team team() { return null; }
}

class Team {
    Team(String name, int places) {}

    String name() { return ""; }

    boolean sign(Player player) { return false; }

    boolean release(Player player) { return false; }

    List<String> players() { return new ArrayList<>(); }

    int goals() { return 0; }

    void disband() {}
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
