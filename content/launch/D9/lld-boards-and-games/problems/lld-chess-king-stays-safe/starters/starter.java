import java.io.*;
import java.util.*;

interface Squares {
    boolean isEmpty(int row, int col);
}

abstract class Piece {
    private final String side;

    Piece(String side) { this.side = side; }

    String side() { return side; }

    boolean isKing() { return false; }

    abstract boolean reaches(Squares squares, int row, int col, int toRow, int toCol);
}

class King extends Piece {
    King(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) { return false; } // TODO
}

class Rook extends Piece {
    Rook(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) { return false; }
}

class Bishop extends Piece {
    Bishop(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) { return false; }
}

class Knight extends Piece {
    Knight(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) { return false; }
}

class Board implements Squares {
    Board(int size) {}

    public boolean isEmpty(int row, int col) { return false; }

    boolean place(Piece piece, int row, int col) { return false; }

    String move(String side, int row, int col, int toRow, int toCol) { return ""; }

    List<String> movesFrom(int row, int col) { return new ArrayList<>(); }

    String state(String side) { return ""; }
}

// ---- The program around your classes. ----
class Scout extends Piece {
    Scout(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) {
        int down = Math.abs(toRow - row), right = Math.abs(toCol - col);
        return down * right == 0 && down + right == 2 && squares.isEmpty((row + toRow) / 2, (col + toCol) / 2);
    }
}

public class Main {
    static Piece make(String kind, String side) {
        return switch (kind) {
            case "king" -> new King(side);
            case "rook" -> new Rook(side);
            case "bishop" -> new Bishop(side);
            case "knight" -> new Knight(side);
            default -> new Scout(side);
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Board[] boards = {new Board(8), new Board(8)};
        int now = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            Board board = boards[now];
            String say = null;
            switch (in.next()) {
                case "new" -> boards[now] = new Board(in.nextInt());
                case "other" -> now = 1 - now;
                case "place" -> say = board.place(make(in.next(), in.next()), in.nextInt(), in.nextInt()) ? "placed" : "refused";
                case "move" -> say = board.move(in.next(), in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt());
                case "moves" -> {
                    List<String> to = board.movesFrom(in.nextInt(), in.nextInt());
                    say = to.isEmpty() ? "-" : String.join(" ", to);
                }
                default -> say = board.state(in.next());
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
