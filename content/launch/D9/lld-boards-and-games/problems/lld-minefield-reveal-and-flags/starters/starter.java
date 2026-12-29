import java.io.*;
import java.util.*;

interface Neighbours {
    /** Cells near this one, each {row, col}. */
    List<int[]> near(int row, int col);
}

interface Watcher {
    void opened(int cells);

    void ended(String state);
}

class AllAround implements Neighbours {
    public List<int[]> near(int row, int col) { return new ArrayList<>(); } // TODO
}

class Sides implements Neighbours {
    public List<int[]> near(int row, int col) { return new ArrayList<>(); }
}

class MineBoard {
    MineBoard(int rows, int cols, List<int[]> mines, Neighbours neighbours) {}

    String reveal(int row, int col) { return ""; }

    String flag(int row, int col) { return ""; }

    String revealAround(int row, int col) { return ""; }

    String state() { return ""; }

    int minesLeft() { return 0; }

    List<String> show() { return new ArrayList<>(); }

    void addWatcher(Watcher watcher) {}
}

// ---- The program around your classes. ----
class Jumps implements Neighbours {
    public List<int[]> near(int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int r = -2; r <= 2; r++) {
            for (int c = -2; c <= 2; c++) {
                if (Math.abs(r * c) == 2) cells.add(new int[] {row + r, col + c});
            }
        }
        return cells;
    }
}

class Diary implements Watcher {
    private final String name;
    private final MineBoard board;
    private final StringBuilder out;

    Diary(String name, MineBoard board, StringBuilder out) {
        this.name = name;
        this.board = board;
        this.out = out;
    }

    public void opened(int cells) {
        out.append(name).append(" opened ").append(cells).append(' ').append(board.state()).append('\n');
    }

    public void ended(String state) { out.append(name).append(" ended ").append(state).append('\n'); }
}

public class Main {
    static MineBoard read(In in) throws IOException {
        int rows = in.nextInt(), cols = in.nextInt();
        String kind = in.next();
        List<int[]> mines = new ArrayList<>();
        for (int k = in.nextInt(); k > 0; k--) mines.add(new int[] {in.nextInt(), in.nextInt()});
        Neighbours near = kind.equals("all") ? new AllAround() : kind.equals("sides") ? new Sides() : new Jumps();
        return new MineBoard(rows, cols, mines, near);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        MineBoard board = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String say = null;
            switch (in.next()) {
                case "new" -> board = read(in);
                case "watch" -> board.addWatcher(new Diary(in.next(), board, out));
                case "reveal" -> say = board.reveal(in.nextInt(), in.nextInt());
                case "flag" -> say = board.flag(in.nextInt(), in.nextInt());
                case "around" -> say = board.revealAround(in.nextInt(), in.nextInt());
                case "state" -> say = board.state();
                case "left" -> say = String.valueOf(board.minesLeft());
                default -> say = String.join("\n", board.show());
            }
            if (say != null) out.append(say).append('\n');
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
