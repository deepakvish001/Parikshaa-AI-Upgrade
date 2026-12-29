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
    // TODO: new, today the board holds the rule
    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) { return false; }
}

class Horse implements Piece {
    public String letter() { return "h"; }
    // new, today the board holds the rule
    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) { return false; }
}

class Camel implements Piece {
    public String letter() { return "c"; }
    // new
    public boolean reaches(Squares squares, int fromRow, int fromCol, int toRow, int toCol) { return false; }
}

class Board implements Squares {
    private final String[][] grid;
    private String turn = "white";

    Board(int size) {
        grid = new String[size][size];
        for (String[] row : grid) Arrays.fill(row, ".");
    }

    public boolean isFree(int row, int col) { return grid[row][col].equals("."); }

    String at(int row, int col) { return grid[row][col]; }

    boolean place(int row, int col, String side, Piece piece) {
        if (!isFree(row, col)) return false;
        grid[row][col] = side.equals("white") ? piece.letter().toUpperCase() : piece.letter();
        return true;
    }

    private static boolean isWhite(String piece) { return Character.isUpperCase(piece.charAt(0)); }

    String move(int fromRow, int fromCol, int toRow, int toCol) {
        String piece = grid[fromRow][fromCol];
        String target = grid[toRow][toCol];
        boolean white = turn.equals("white");
        if (piece.equals(".")) return "empty";
        if (isWhite(piece) != white) return "turn";
        if (!target.equals(".") && isWhite(target) == white) return "own";
        int down = Math.abs(toRow - fromRow), right = Math.abs(toCol - fromCol);
        if (piece.equalsIgnoreCase("e")) {
            if (down > 0 && right > 0) return "no";
            for (int i = 1; i < Math.max(down, right); i++) {
                int row = fromRow + i * Integer.compare(toRow, fromRow);
                int col = fromCol + i * Integer.compare(toCol, fromCol);
                if (!isFree(row, col)) return "no";
            }
        } else if (piece.equalsIgnoreCase("h")) {
            if (down * right != 2) return "no";
        } else {
            return "no";
        }
        grid[fromRow][fromCol] = ".";
        grid[toRow][toCol] = piece;
        turn = white ? "black" : "white";
        return target.equals(".") ? "ok" : "took";
    }

    // new
    boolean undo() { return false; }
    boolean redo() { return false; }
    List<String> taken(String side) { return new ArrayList<>(); }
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
