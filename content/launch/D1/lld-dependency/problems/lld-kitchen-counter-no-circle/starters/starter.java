import java.io.*;
import java.util.*;

interface ReadyListener {
    void ready(int number);
}

class Kitchen {
    Kitchen(int stoves) {} // TODO

    void setListener(ReadyListener listener) {}

    void cook(int number, int minutes) {}

    void passTime(int minutes) {}

    List<Integer> cooking() { return new ArrayList<>(); }
}

class Counter implements ReadyListener {
    Counter(Kitchen kitchen) {}

    int order(String table, int minutes) { return 0; }

    public void ready(int number) {}

    List<Integer> served() { return new ArrayList<>(); }

    int waiting(String table) { return 0; }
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
