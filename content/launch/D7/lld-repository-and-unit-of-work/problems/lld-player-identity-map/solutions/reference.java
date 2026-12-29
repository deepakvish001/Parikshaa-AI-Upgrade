import java.io.*;
import java.util.*;

class Row {
    final String id, team;
    final int points;

    Row(String id, String team, int points) {
        this.id = id;
        this.team = team;
        this.points = points;
    }
}

class Player {
    final String id, team;
    int points;

    Player(String id, String team, int points) {
        this.id = id;
        this.team = team;
        this.points = points;
    }
}

interface PlayerTable {
    Row rowById(String id);
    List<Row> rowsOfTeam(String team);
}

class PlayerRepository {
    private final PlayerTable table;
    private final Map<String, Player> loaded = new HashMap<>();

    PlayerRepository(PlayerTable table) { this.table = table; }

    Player byId(String id) {
        if (loaded.containsKey(id)) return loaded.get(id);
        Row row = table.rowById(id);
        return row == null ? null : playerOf(row);
    }

    List<Player> ofTeam(String team) {
        List<Player> players = new ArrayList<>();
        for (Row row : table.rowsOfTeam(team)) players.add(playerOf(row));
        return players;
    }

    void forget() { loaded.clear(); }

    private Player playerOf(Row row) {
        return loaded.computeIfAbsent(row.id, id -> new Player(id, row.team, row.points));
    }
}

// ---- The program around your classes. ----
class ClubTable implements PlayerTable {
    private final TreeMap<String, Row> rows = new TreeMap<>();
    int reads = 0;

    void put(String id, String team, int points) {
        rows.put(id, new Row(id, rows.containsKey(id) ? rows.get(id).team : team, points));
    }

    public Row rowById(String id) {
        reads++;
        return rows.get(id);
    }

    public List<Row> rowsOfTeam(String team) {
        List<Row> found = new ArrayList<>();
        for (Row r : rows.values()) if (r.team.equals(team)) found.add(r);
        return found;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        ClubTable table = new ClubTable();
        PlayerRepository[] repos = {new PlayerRepository(table), new PlayerRepository(table)};
        PlayerRepository repo = repos[0];
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "put" -> table.put(in.next(), in.next(), in.nextInt());
                case "use" -> repo = repos[in.nextInt() - 1];
                case "forget" -> repo.forget();
                case "reads" -> out.append(table.reads).append('\n');
                case "team" -> {
                    List<String> words = new ArrayList<>();
                    for (Player p : repo.ofTeam(in.next())) words.add(p.id + ":" + p.points);
                    out.append(words.isEmpty() ? "-" : String.join(" ", words)).append('\n');
                }
                default -> {
                    Player player = repo.byId(in.next());
                    int more = name.equals("add") ? in.nextInt() : 0;
                    if (player == null) {
                        out.append("none\n");
                    } else if (name.equals("same")) {
                        boolean same = false;
                        for (Player p : repo.ofTeam(player.team)) same |= p == player;
                        out.append(same ? "same\n" : "different\n");
                    } else {
                        player.points += more;
                        out.append(player.points).append('\n');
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
