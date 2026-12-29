import java.io.*;
import java.util.*;

interface ReadyListener {
    void ready(int number);
}

class Dish {
    final int number;
    int minutes;

    Dish(int number, int minutes) {
        this.number = number;
        this.minutes = minutes;
    }
}

class Kitchen {
    private final int stoves;
    private final List<Dish> onStoves = new ArrayList<>();
    private final Deque<Dish> queue = new ArrayDeque<>();
    private ReadyListener listener;

    Kitchen(int stoves) { this.stoves = stoves; }

    void setListener(ReadyListener listener) { this.listener = listener; }

    void cook(int number, int minutes) {
        queue.add(new Dish(number, minutes));
        start();
    }

    void passTime(int minutes) {
        for (int i = 0; i < minutes; i++) {
            List<Dish> done = new ArrayList<>();
            for (Dish dish : onStoves) if (--dish.minutes == 0) done.add(dish);
            onStoves.removeAll(done);
            for (Dish dish : done) if (listener != null) listener.ready(dish.number);
            start();
        }
    }

    List<Integer> cooking() {
        List<Integer> numbers = new ArrayList<>();
        for (Dish dish : onStoves) numbers.add(dish.number);
        return numbers;
    }

    private void start() {
        while (!queue.isEmpty() && onStoves.size() < stoves) onStoves.add(queue.poll());
    }
}

class Counter implements ReadyListener {
    private final Kitchen kitchen;
    private final Map<String, Deque<Dish>> lines = new HashMap<>();
    private final Map<Integer, String> tableOf = new HashMap<>();
    private final List<Integer> served = new ArrayList<>();
    private int last = 0;

    Counter(Kitchen kitchen) { this.kitchen = kitchen; }

    int order(String table, int minutes) {
        Deque<Dish> line = lines.computeIfAbsent(table, k -> new ArrayDeque<>());
        line.add(new Dish(++last, minutes));
        if (line.size() == 1) give(table);
        return last;
    }

    public void ready(int number) {
        String table = tableOf.remove(number);
        if (table == null) return;
        served.add(number);
        lines.get(table).poll();
        if (!lines.get(table).isEmpty()) give(table);
    }

    List<Integer> served() { return new ArrayList<>(served); }

    int waiting(String table) { return lines.containsKey(table) ? lines.get(table).size() : 0; }

    private void give(String table) {
        Dish dish = lines.get(table).peek();
        tableOf.put(dish.number, table);
        kitchen.cook(dish.number, dish.minutes);
    }
}

// ---- The program around your classes. ----
class Board implements ReadyListener {
    final List<Integer> heard = new ArrayList<>();
    private final ReadyListener following;

    Board(ReadyListener following) { this.following = following; }

    public void ready(int number) {
        heard.add(number);
        following.ready(number);
    }
}

public class Main {
    static Kitchen kitchen;
    static Counter counter;
    static Board board;
    static int staff;

    static void open(int stoves) {
        kitchen = new Kitchen(stoves);
        counter = new Counter(kitchen);
        kitchen.setListener(counter);
        board = new Board(counter);
        staff = 5000;
    }

    static String show(List<Integer> list) {
        StringBuilder s = new StringBuilder();
        for (int x : list) s.append(s.length() > 0 ? " " : "").append(x);
        return list.isEmpty() ? "-\n" : s + "\n";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        open(2);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> open(in.nextInt());
                case "order" -> out.append(counter.order(in.next(), in.nextInt())).append('\n');
                case "waiting" -> out.append(counter.waiting(in.next())).append('\n');
                case "served" -> {
                    List<Integer> got = counter.served();
                    out.append(show(got));
                    got.clear();
                }
                case "pass" -> kitchen.passTime(in.nextInt());
                case "cooking" -> out.append(show(kitchen.cooking()));
                case "staff" -> kitchen.cook(++staff, in.nextInt());
                case "board" -> {
                    board = new Board(counter);
                    kitchen.setListener(board);
                }
                default -> out.append(show(board.heard));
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
