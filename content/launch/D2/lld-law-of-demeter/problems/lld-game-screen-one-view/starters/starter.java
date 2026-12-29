import java.io.*;
import java.util.*;

interface GameView {
    String place();

    int health();

    int foes();

    List<String> exits();

    List<String> items();

    int carried(String item);

    int freePockets();
}

class Room {
    final String name;
    final Set<String> doors = new TreeSet<>();
    final List<Integer> foes = new ArrayList<>();

    Room(String name) { this.name = name; }
}

class Player {
    Room room;
    int health = 20;
    final List<String> bag = new ArrayList<>();

    Player(Room room) { this.room = room; }
}

class Game implements GameView {
    final Map<String, Room> rooms = new HashMap<>();
    final Player player;

    Game(String start, int pockets, int size) {
        rooms.put(start, new Room(start));
        player = new Player(rooms.get(start));
    }

    boolean addRoom(String name) { return rooms.putIfAbsent(name, new Room(name)) == null; }

    boolean link(String a, String b) {
        if (!rooms.containsKey(a) || !rooms.containsKey(b) || a.equals(b)) return false;
        rooms.get(b).doors.add(a);
        return rooms.get(a).doors.add(b);
    }

    boolean addFoe(String room, int power) { return rooms.containsKey(room) && rooms.get(room).foes.add(power); }

    boolean walk(String room) {
        if (player.health == 0 || !player.room.doors.contains(room)) return false;
        player.room = rooms.get(room);
        return true;
    }

    int pick(String item, int count) {
        for (int i = 0; i < count; i++) player.bag.add(item);
        return count;
    }

    boolean drop(String item) { return player.bag.remove(item); }

    boolean fight() {
        if (player.health == 0 || player.room.foes.isEmpty()) return false;
        int power = player.room.foes.remove(0);
        if (!drop("shield")) player.health = Math.max(0, player.health - power);
        return true;
    }

    // TODO
    public String place() { return ""; }

    public int health() { return 0; }

    public int foes() { return 0; }

    public List<String> exits() { return new ArrayList<>(); }

    public List<String> items() { return new ArrayList<>(); }

    public int carried(String item) { return 0; }

    public int freePockets() { return 0; }
}

class Screen {
    private final GameView view;

    Screen(GameView view) { this.view = view; }

    private Player player() { return view instanceof Game ? ((Game) view).player : null; }

    String top() {
        Player player = player();
        if (player == null) return "?";
        return player.room.name + " " + player.health + " hp " + player.room.foes.size() + " foes";
    }

    String bag() {
        Player player = player();
        if (player == null) return "?";
        StringBuilder text = new StringBuilder();
        for (String item : new TreeSet<>(player.bag)) {
            text.append(item).append(' ').append(Collections.frequency(player.bag, item)).append(", ");
        }
        return text + "free 0";
    }

    String doors() {
        Player player = player();
        if (player == null) return "?";
        return player.room.doors.isEmpty() ? "-" : String.join(" ", player.room.doors);
    }

    String advice() {
        Player player = player();
        if (player == null) return "?";
        if (player.health == 0) return "over";
        if (player.room.foes.isEmpty()) return "safe";
        if (player.bag.contains("shield")) return "fight";
        return player.room.doors.isEmpty() ? "trapped" : "leave";
    }
}

// ---- The program around your classes. ----
class Recording implements GameView {
    private final String place, exit, item;
    private final int health, foes, free, count;

    Recording(In in) throws IOException {
        place = in.next();
        health = in.nextInt();
        foes = in.nextInt();
        free = in.nextInt();
        exit = in.next();
        item = in.next();
        count = in.nextInt();
    }

    public String place() { return place; }

    public int health() { return health; }

    public int foes() { return foes; }

    public List<String> exits() { return new ArrayList<>(List.of(exit)); }

    public List<String> items() { return new ArrayList<>(List.of(item)); }

    public int carried(String name) { return name.equals(item) ? count : 0; }

    public int freePockets() { return free; }
}

public class Main {
    static String show(Screen s) { return s.top() + "\n" + s.bag() + "\n" + s.doors() + "\n" + s.advice() + "\n"; }

    static String word(boolean answer) { return answer ? "yes\n" : "no\n"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<Game> games = new ArrayList<>();
        List<Screen> screens = new ArrayList<>();
        int now = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("demo")) {
                out.append(show(new Screen(new Recording(in))));
                continue;
            }
            if (name.equals("game")) {
                games.add(new Game(in.next(), in.nextInt(), in.nextInt()));
                now = games.size() - 1;
                screens.add(new Screen(games.get(now)));
                continue;
            }
            Game game = games.get(now);
            switch (name) {
                case "turn" -> now = in.nextInt() - 1;
                case "show" -> out.append(show(screens.get(now)));
                case "spoil" -> {
                    game.exits().clear();
                    game.items().clear();
                }
                case "pick" -> out.append(game.pick(in.next(), in.nextInt())).append('\n');
                case "room" -> out.append(word(game.addRoom(in.next())));
                case "link" -> out.append(word(game.link(in.next(), in.next())));
                case "foe" -> out.append(word(game.addFoe(in.next(), in.nextInt())));
                case "walk" -> out.append(word(game.walk(in.next())));
                case "drop" -> out.append(word(game.drop(in.next())));
                default -> out.append(word(game.fight()));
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
