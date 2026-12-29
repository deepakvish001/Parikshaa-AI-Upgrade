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
    public List<int[]> near(int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int r = -1; r <= 1; r++) {
            for (int c = -1; c <= 1; c++) {
                if (r != 0 || c != 0) cells.add(new int[] {row + r, col + c});
            }
        }
        return cells;
    }
}

class Sides implements Neighbours {
    public List<int[]> near(int row, int col) {
        return List.of(new int[] {row - 1, col}, new int[] {row, col - 1}, new int[] {row, col + 1}, new int[] {row + 1, col});
    }
}

class MineBoard {
    private final int rows, cols, mineCount;
    private final Neighbours neighbours;
    private final boolean[][] mine, open, flagged;
    private final List<Watcher> watchers = new ArrayList<>();
    private int openCount = 0, flagCount = 0;
    private boolean lost = false;

    MineBoard(int rows, int cols, List<int[]> mines, Neighbours neighbours) {
        this.rows = rows;
        this.cols = cols;
        this.mineCount = mines.size();
        this.neighbours = neighbours;
        this.mine = new boolean[rows][cols];
        this.open = new boolean[rows][cols];
        this.flagged = new boolean[rows][cols];
        for (int[] cell : mines) mine[cell[0]][cell[1]] = true;
    }

    void addWatcher(Watcher watcher) { watchers.add(watcher); }

    String reveal(int row, int col) {
        String refused = refusal(row, col);
        if (refused != null) return refused;
        if (open[row][col]) return "open";
        if (flagged[row][col]) return "flagged";
        return openFrom(List.of(new int[] {row, col}));
    }

    String flag(int row, int col) {
        String refused = refusal(row, col);
        if (refused != null) return refused;
        if (open[row][col]) return "open";
        flagged[row][col] = !flagged[row][col];
        flagCount += flagged[row][col] ? 1 : -1;
        return flagged[row][col] ? "set" : "removed";
    }

    String revealAround(int row, int col) {
        String refused = refusal(row, col);
        if (refused != null) return refused;
        int flags = 0;
        List<int[]> hidden = new ArrayList<>();
        for (int[] c : near(row, col)) {
            if (flagged[c[0]][c[1]]) flags++;
            else if (!open[c[0]][c[1]]) hidden.add(c);
        }
        if (!open[row][col] || flags != number(row, col) || hidden.isEmpty()) return "wait";
        return openFrom(hidden);
    }

    String state() {
        if (lost) return "lost";
        return openCount + mineCount == rows * cols ? "won" : "playing";
    }

    int minesLeft() { return mineCount - flagCount; }

    List<String> show() {
        List<String> lines = new ArrayList<>();
        for (int r = 0; r < rows; r++) {
            StringBuilder line = new StringBuilder();
            for (int c = 0; c < cols; c++) line.append(sign(r, c));
            lines.add(line.toString());
        }
        return lines;
    }

    private String sign(int row, int col) {
        if (!open[row][col]) return flagged[row][col] ? "F" : "#";
        return mine[row][col] ? "*" : String.valueOf(number(row, col));
    }

    private String refusal(int row, int col) {
        if (!state().equals("playing")) return "over";
        return inside(row, col) ? null : "outside";
    }

    private boolean inside(int row, int col) { return row >= 0 && row < rows && col >= 0 && col < cols; }

    private List<int[]> near(int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int[] c : neighbours.near(row, col)) {
            if (inside(c[0], c[1])) cells.add(c);
        }
        return cells;
    }

    private int number(int row, int col) {
        int mines = 0;
        for (int[] c : near(row, col)) mines += mine[c[0]][c[1]] ? 1 : 0;
        return mines;
    }

    private String openFrom(List<int[]> cells) {
        int before = openCount;
        Deque<int[]> waiting = new ArrayDeque<>(cells);
        while (!waiting.isEmpty()) {
            int[] cell = waiting.pop();
            int r = cell[0], c = cell[1];
            if (open[r][c] || flagged[r][c]) continue;
            open[r][c] = true;
            openCount++;
            if (mine[r][c]) lost = true;
            else if (number(r, c) == 0) waiting.addAll(near(r, c));
        }
        tell(openCount - before);
        return lost ? "boom" : "safe";
    }

    private void tell(int cells) {
        for (Watcher watcher : watchers) watcher.opened(cells);
        if (state().equals("playing")) return;
        for (Watcher watcher : watchers) watcher.ended(state());
    }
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
