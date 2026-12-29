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

class Bag {
    private final int pockets, size;
    private final Map<String, Integer> counts = new TreeMap<>();

    Bag(int pockets, int size) {
        this.pockets = pockets;
        this.size = size;
    }

    int count(String item) { return counts.getOrDefault(item, 0); }

    List<String> kinds() { return new ArrayList<>(counts.keySet()); }

    private int pocketsFor(int count) { return (count + size - 1) / size; }

    int free() {
        int used = 0;
        for (int count : counts.values()) used += pocketsFor(count);
        return pockets - used;
    }

    int add(String item, int count) {
        int have = count(item);
        int fit = Math.min(count, (free() + pocketsFor(have)) * size - have);
        if (fit > 0) counts.put(item, have + fit);
        return fit;
    }

    boolean removeOne(String item) {
        if (count(item) == 0) return false;
        counts.computeIfPresent(item, (name, count) -> count == 1 ? null : count - 1);
        return true;
    }
}

class Room {
    final String name;
    final Set<String> doors = new TreeSet<>();
    final Deque<Integer> foes = new ArrayDeque<>();

    Room(String name) { this.name = name; }
}

class Game implements GameView {
    private final Map<String, Room> rooms = new HashMap<>();
    private final Bag bag;
    private Room here;
    private int health = 20;

    Game(String start, int pockets, int size) {
        here = new Room(start);
        rooms.put(start, here);
        bag = new Bag(pockets, size);
    }

    boolean addRoom(String name) { return rooms.putIfAbsent(name, new Room(name)) == null; }

    boolean link(String a, String b) {
        if (!rooms.containsKey(a) || !rooms.containsKey(b) || a.equals(b)) return false;
        rooms.get(b).doors.add(a);
        return rooms.get(a).doors.add(b);
    }

    boolean addFoe(String room, int power) { return rooms.containsKey(room) && rooms.get(room).foes.add(power); }

    boolean walk(String room) {
        if (health == 0 || !here.doors.contains(room)) return false;
        here = rooms.get(room);
        return true;
    }

    int pick(String item, int count) { return health > 0 ? bag.add(item, count) : 0; }

    boolean drop(String item) { return bag.removeOne(item); }

    boolean fight() {
        if (health == 0 || here.foes.isEmpty()) return false;
        int power = here.foes.removeFirst();
        if (!bag.removeOne("shield")) health = Math.max(0, health - power);
        return true;
    }

    public String place() { return here.name; }

    public int health() { return health; }

    public int foes() { return here.foes.size(); }

    public List<String> exits() { return new ArrayList<>(here.doors); }

    public List<String> items() { return bag.kinds(); }

    public int carried(String item) { return bag.count(item); }

    public int freePockets() { return bag.free(); }
}

class Screen {
    private final GameView view;

    Screen(GameView view) { this.view = view; }

    String top() { return view.place() + " " + view.health() + " hp " + view.foes() + " foes"; }

    String bag() {
        StringBuilder text = new StringBuilder();
        for (String item : view.items()) text.append(item).append(' ').append(view.carried(item)).append(", ");
        return text + "free " + view.freePockets();
    }

    String doors() {
        List<String> exits = view.exits();
        return exits.isEmpty() ? "-" : String.join(" ", exits);
    }

    String advice() {
        if (view.health() == 0) return "over";
        if (view.foes() == 0) return "safe";
        if (view.carried("shield") > 0) return "fight";
        return view.exits().isEmpty() ? "trapped" : "leave";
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
