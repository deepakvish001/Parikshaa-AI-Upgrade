import java.io.*;
import java.util.*;

interface Guest {
    String name();
    void tell(String news);
}

interface Table {
    String sit(Guest guest);
    String ready(String name);
    String play(String name, int points);
    String leave(String name);
}

class Player implements Guest {
    Player(String name, Table table) {} // TODO

    public String name() { return ""; }

    public void tell(String news) {}

    List<String> news() { return new ArrayList<>(); }

    String sit() { return ""; }

    String ready() { return ""; }

    String play(int points) { return ""; }

    String leave() { return ""; }
}

class Lobby implements Table {
    Lobby(int seats, int target) {}

    public String sit(Guest guest) { return ""; }

    public String ready(String name) { return ""; }

    public String play(String name, int points) { return ""; }

    public String leave(String name) { return ""; }

    List<String> seated() { return new ArrayList<>(); }

    String turn() { return ""; }

    int score(String name) { return 0; }
}

// ---- The program around your classes. ----
class Robot implements Guest {
    private final String name;
    private final int points;
    final Table table;

    Robot(String name, Table table, int points) {
        this.name = name;
        this.table = table;
        this.points = points;
    }

    public String name() { return name; }

    public void tell(String news) {
        if (!news.equals("turn")) return;
        Main.out.append(name + " plays " + points + "\n");
        table.play(name, points);
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static String dash(String s) { return s.isEmpty() ? "-" : s; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Lobby> lobbies = new HashMap<>();
        Map<String, Player> players = new HashMap<>();
        Map<String, Robot> robots = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String c = in.next(), name = in.next(), line = "";
            Player p = players.get(name);
            Robot r = robots.get(name);
            switch (c) {
                case "lobby" -> lobbies.put(name, new Lobby(in.nextInt(), in.nextInt()));
                case "guest" -> players.put(name, new Player(name, lobbies.get(in.next())));
                case "robot" -> robots.put(name, new Robot(name, lobbies.get(in.next()), in.nextInt()));
                case "sit" -> line = p != null ? p.sit() : r.table.sit(r);
                case "ready" -> line = p != null ? p.ready() : r.table.ready(name);
                case "leave" -> line = p != null ? p.leave() : r.table.leave(name);
                case "play" -> line = p.play(in.nextInt());
                case "news" -> line = dash(String.join(" ", p.news()));
                default -> {
                    Lobby lobby = lobbies.get(name);
                    List<String> names = lobby.seated();
                    for (String n : names) line += (line.isEmpty() ? "" : " ") + n + ":" + lobby.score(n);
                    names.clear();
                    line = dash(line) + " | " + dash(lobby.turn());
                }
            }
            if (!c.equals("lobby") && !c.equals("guest") && !c.equals("robot")) out.append(line).append('\n');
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
