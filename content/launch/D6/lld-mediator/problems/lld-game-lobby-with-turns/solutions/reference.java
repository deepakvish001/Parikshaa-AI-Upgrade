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
    private final String name;
    private final Table table;
    private List<String> news = new ArrayList<>();

    Player(String name, Table table) {
        this.name = name;
        this.table = table;
    }

    public String name() { return name; }

    public void tell(String item) { news.add(item); }

    List<String> news() {
        List<String> fresh = news;
        news = new ArrayList<>();
        return fresh;
    }

    String sit() { return table.sit(this); }

    String ready() { return table.ready(name); }

    String play(int points) { return table.play(name, points); }

    String leave() { return table.leave(name); }
}

class Lobby implements Table {
    private final int seats, target;
    private final Map<String, Guest> guests = new LinkedHashMap<>();
    private final Set<String> ready = new HashSet<>();
    private final Map<String, Integer> scores = new HashMap<>();
    private String turn = "";

    Lobby(int seats, int target) {
        this.seats = seats;
        this.target = target;
    }

    public String sit(Guest guest) {
        if (guests.containsKey(guest.name())) return "again";
        if (!turn.isEmpty()) return "playing";
        if (guests.size() == seats) return "full";
        tellAll("joined:" + guest.name());
        guests.put(guest.name(), guest);
        return "sat";
    }

    public String ready(String name) {
        if (!guests.containsKey(name)) return "unknown";
        if (!turn.isEmpty()) return "playing";
        if (!ready.add(name)) return "again";
        return startIfAllReady() ? "started" : "ready";
    }

    public String play(String name, int points) {
        if (!guests.containsKey(name)) return "unknown";
        if (turn.isEmpty()) return "not-playing";
        if (!turn.equals(name)) return "not-your-turn";
        if (scores.merge(name, points, Integer::sum) >= target) {
            end(name);
            return "won";
        }
        giveTurn(nextAfter(name));
        return "played";
    }

    public String leave(String name) {
        if (!guests.containsKey(name)) return "unknown";
        String following = nextAfter(name);
        guests.remove(name);
        ready.remove(name);
        scores.remove(name);
        tellAll("left:" + name);
        if (turn.isEmpty()) startIfAllReady();
        else if (guests.size() == 1) end(following);
        else if (turn.equals(name)) giveTurn(following);
        return "left";
    }

    List<String> seated() { return new ArrayList<>(guests.keySet()); }

    String turn() { return turn; }

    int score(String name) { return scores.getOrDefault(name, 0); }

    private boolean startIfAllReady() {
        if (guests.size() < 2 || ready.size() < guests.size()) return false;
        tellAll("start");
        giveTurn(seated().get(0));
        return true;
    }

    private void end(String winner) {
        turn = "";
        ready.clear();
        scores.clear();
        tellAll("won:" + winner);
    }

    private String nextAfter(String name) {
        List<String> names = seated();
        return names.get((names.indexOf(name) + 1) % names.size());
    }

    private void giveTurn(String name) {
        turn = name;
        guests.get(name).tell("turn");
    }

    private void tellAll(String news) {
        for (Guest guest : guests.values()) guest.tell(news);
    }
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
