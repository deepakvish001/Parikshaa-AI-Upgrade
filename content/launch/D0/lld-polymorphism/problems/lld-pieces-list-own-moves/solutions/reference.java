import java.io.*;
import java.util.*;

interface Piece {
    String side();

    List<int[]> moves(Board board, int row, int col);
}

class Board {
    private final int rows, cols;
    private final Piece[][] cells;

    Board(int rows, int cols) {
        this.rows = rows;
        this.cols = cols;
        this.cells = new Piece[rows + 1][cols + 1];
    }

    private boolean inside(int row, int col) { return 1 <= row && row <= rows && 1 <= col && col <= cols; }

    boolean put(Piece piece, int row, int col) {
        if (!inside(row, col) || cells[row][col] != null) return false;
        cells[row][col] = piece;
        return true;
    }

    Piece at(int row, int col) { return inside(row, col) ? cells[row][col] : null; }

    boolean canLand(String side, int row, int col) {
        Piece there = at(row, col);
        return inside(row, col) && (there == null || !there.side().equals(side));
    }

    List<int[]> moves(int row, int col) {
        Piece piece = at(row, col);
        if (piece == null) return new ArrayList<>();
        List<int[]> found = new ArrayList<>(piece.moves(this, row, col));
        found.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        return found;
    }

    boolean move(int row, int col, int toRow, int toCol) {
        for (int[] cell : moves(row, col)) {
            if (cell[0] == toRow && cell[1] == toCol) {
                cells[toRow][toCol] = cells[row][col];
                cells[row][col] = null;
                return true;
            }
        }
        return false;
    }
}

class Cart implements Piece {
    private static final int[][] STRAIGHT = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
    private final String side;
    private final int reach;

    Cart(String side, int reach) {
        this.side = side;
        this.reach = reach;
    }

    public String side() { return side; }

    public List<int[]> moves(Board board, int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int[] d : STRAIGHT) {
            for (int step = 1; step <= reach; step++) {
                int r = row + d[0] * step, c = col + d[1] * step;
                if (board.canLand(side, r, c)) cells.add(new int[] {r, c});
                if (board.at(r, c) != null) break;
            }
        }
        return cells;
    }
}

class Frog implements Piece {
    private static final int[][] JUMPS = {{-2, 0}, {2, 0}, {0, -2}, {0, 2}};
    private final String side;

    Frog(String side) { this.side = side; }

    public String side() { return side; }

    public List<int[]> moves(Board board, int row, int col) {
        List<int[]> cells = new ArrayList<>();
        for (int[] d : JUMPS)
            if (board.canLand(side, row + d[0], col + d[1])) cells.add(new int[] {row + d[0], col + d[1]});
        return cells;
    }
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
