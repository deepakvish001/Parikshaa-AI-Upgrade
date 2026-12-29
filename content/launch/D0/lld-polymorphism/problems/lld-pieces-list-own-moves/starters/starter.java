import java.io.*;
import java.util.*;

interface Piece {
    String side();

    List<int[]> moves(Board board, int row, int col);
}

class Board {
    Board(int rows, int cols) {} // TODO
    boolean put(Piece piece, int row, int col) { return false; }
    Piece at(int row, int col) { return null; }
    boolean canLand(String side, int row, int col) { return false; }
    List<int[]> moves(int row, int col) { return new ArrayList<>(); }
    boolean move(int row, int col, int toRow, int toCol) { return false; }
}

class Cart implements Piece {
    Cart(String side, int reach) {}
    public String side() { return ""; }
    public List<int[]> moves(Board board, int row, int col) { return new ArrayList<>(); }
}

class Frog implements Piece {
    Frog(String side) {}
    public String side() { return ""; }
    public List<int[]> moves(Board board, int row, int col) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Sparrow implements Piece {
    private final String side;

    Sparrow(String side) { this.side = side; }

    public String side() { return side; }

    public List<int[]> moves(Board board, int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int r = row + 1; r >= row - 1; r -= 2)
            for (int c = col + 1; c >= col - 1; c -= 2)
                if (board.canLand(side, r, c)) cells.add(new int[] {r, c});
        return cells;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Board board = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            Piece piece = switch (name) {
                case "cart" -> new Cart(in.next(), in.nextInt());
                case "frog" -> new Frog(in.next());
                case "sparrow" -> new Sparrow(in.next());
                default -> null;
            };
            int a = in.nextInt(), b = in.nextInt();
            if (name.equals("board")) {
                board = new Board(a, b);
                continue;
            }
            if (piece != null) {
                out.append(board.put(piece, a, b) ? "yes" : "no");
            } else if (name.equals("at")) {
                Piece there = board.at(a, b);
                out.append(there == null ? "empty" : there.side());
            } else if (name.equals("move")) {
                out.append(board.move(a, b, in.nextInt(), in.nextInt()) ? "yes" : "no");
            } else {
                StringJoiner cells = new StringJoiner(" ").setEmptyValue("-");
                for (int[] cell : board.moves(a, b)) cells.add(cell[0] + ":" + cell[1]);
                out.append(cells);
            }
            out.append('\n');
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
