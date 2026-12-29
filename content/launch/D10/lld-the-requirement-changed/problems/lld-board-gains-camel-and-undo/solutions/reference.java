import java.io.*;
import java.util.*;

interface Squares {
    boolean isFree(int row, int col);
}

interface Piece {
    String letter();

    boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol);

    default Piece after(int fromRow, int fromCol, int toRow, int toCol) { return this; }
}

class Elephant implements Piece {
    public String letter() { return "e"; }

    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) {
        if (fromRow != toRow && fromCol != toCol) return false;
        int steps = Math.abs(toRow - fromRow) + Math.abs(toCol - fromCol);
        int down = Integer.compare(toRow, fromRow), right = Integer.compare(toCol, fromCol);
        for (int i = 1; i < steps; i++)
            if (!squares.isFree(fromRow + i * down, fromCol + i * right)) return false;
        return true;
    }
}

class Horse implements Piece {
    public String letter() { return "h"; }

    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) {
        return Math.abs(toRow - fromRow) * Math.abs(toCol - fromCol) == 2;
    }
}

class Camel implements Piece {
    private final boolean canLeap;

    Camel() { this(true); }

    private Camel(boolean canLeap) { this.canLeap = canLeap; }

    public String letter() { return "c"; }

    private static boolean isLeap(int down, int right) { return down * right == 0 && down + right == 3; }

    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) {
        int down = Math.abs(toRow - fromRow), right = Math.abs(toCol - fromCol);
        return Math.max(down, right) == 1 || canLeap && isLeap(down, right);
    }

    public Piece after(int fromRow, int fromCol, int toRow, int toCol) {
        return isLeap(Math.abs(toRow - fromRow), Math.abs(toCol - fromCol)) ? new Camel(false) : this;
    }
}

class Owned {
    final String side;
    final Piece piece;

    Owned(String side, Piece piece) {
        this.side = side;
        this.piece = piece;
    }
}

class Move {
    final int fromRow, fromCol, toRow, toCol;
    final Owned before, after, taken;

    Move(int fromRow, int fromCol, int toRow, int toCol, Owned before, Owned taken) {
        this.fromRow = fromRow;
        this.fromCol = fromCol;
        this.toRow = toRow;
        this.toCol = toCol;
        this.before = before;
        this.after = new Owned(before.side, before.piece.after(fromRow, fromCol, toRow, toCol));
        this.taken = taken;
    }
}

class Board implements Squares {
    private final Owned[][] grid;
    private final List<Move> done = new ArrayList<>();
    private final Deque<Move> undone = new ArrayDeque<>();

    Board(int size) { grid = new Owned[size][size]; }

    public boolean isFree(int row, int col) { return grid[row][col] == null; }

    private String turn() { return done.size() % 2 == 0 ? "white" : "black"; }

    boolean place(int row, int col, String side, Piece piece) {
        if (!isFree(row, col)) return false;
        grid[row][col] = new Owned(side, piece);
        return true;
    }

    String at(int row, int col) {
        if (isFree(row, col)) return ".";
        String letter = grid[row][col].piece.letter();
        return grid[row][col].side.equals("white") ? letter.toUpperCase() : letter;
    }

    String move(int fromRow, int fromCol, int toRow, int toCol) {
        Owned mover = grid[fromRow][fromCol], target = grid[toRow][toCol];
        if (mover == null) return "empty";
        if (!mover.side.equals(turn())) return "turn";
        if (target != null && target.side.equals(mover.side)) return "own";
        if (!mover.piece.reaches(this, fromRow, fromCol, toRow, toCol)) return "no";
        make(new Move(fromRow, fromCol, toRow, toCol, mover, target));
        undone.clear();
        return target == null ? "ok" : "took";
    }

    private void make(Move m) {
        grid[m.fromRow][m.fromCol] = null;
        grid[m.toRow][m.toCol] = m.after;
        done.add(m);
    }

    boolean undo() {
        if (done.isEmpty()) return false;
        Move m = done.remove(done.size() - 1);
        grid[m.toRow][m.toCol] = m.taken;
        grid[m.fromRow][m.fromCol] = m.before;
        undone.push(m);
        return true;
    }

    boolean redo() {
        if (undone.isEmpty()) return false;
        make(undone.pop());
        return true;
    }

    List<String> taken(String side) {
        List<String> letters = new ArrayList<>();
        for (Move m : done) if (m.taken != null && m.after.side.equals(side)) letters.add(m.taken.piece.letter());
        return letters;
    }
}

// ---- The program around your classes. ----
class Runner implements Piece {
    private final int breath;

    Runner(int breath) { this.breath = breath; }

    public String letter() { return "r"; }

    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) {
        return breath > 0 && Math.abs(toRow - fromRow) == 1 && Math.abs(toCol - fromCol) == 1;
    }

    public Piece after(int fromRow, int fromCol, int toRow, int toCol) { return new Runner(breath - 1); }
}

public class Main {
    static Piece piece(String kind) {
        switch (kind) {
            case "elephant": return new Elephant();
            case "horse": return new Horse();
            case "camel": return new Camel();
            default: return new Runner(3);
        }
    }

    static String show(Board board, int size) {
        StringJoiner rows = new StringJoiner("/");
        for (int r = 0; r < size; r++) {
            StringBuilder row = new StringBuilder();
            for (int c = 0; c < size; c++) row.append(board.at(r, c));
            rows.add(row);
        }
        return rows.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Board board = null;
        int size = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            String line;
            switch (in.next()) {
                case "board":
                    size = in.nextInt();
                    board = new Board(size);
                    continue;
                case "place":
                    line = board.place(in.nextInt(), in.nextInt(), in.next(), piece(in.next())) ? "yes" : "no";
                    break;
                case "move":
                    line = board.move(in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt());
                    break;
                case "taken":
                    List<String> letters = board.taken(in.next());
                    line = letters.isEmpty() ? "-" : String.join(" ", letters);
                    break;
                case "show": line = show(board, size); break;
                case "undo": line = board.undo() ? "yes" : "no"; break;
                default: line = board.redo() ? "yes" : "no";
            }
            out.append(line).append('\n');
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
