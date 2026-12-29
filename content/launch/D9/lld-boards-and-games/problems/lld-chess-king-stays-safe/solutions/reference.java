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

    boolean isKing() { return true; }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) {
        return Math.max(Math.abs(toRow - row), Math.abs(toCol - col)) == 1;
    }
}

abstract class Slider extends Piece {
    Slider(String side) { super(side); }

    protected boolean clearBetween(Squares squares, int row, int col, int toRow, int toCol) {
        int down = Integer.signum(toRow - row), right = Integer.signum(toCol - col);
        for (int r = row + down, c = col + right; r != toRow || c != toCol; r += down, c += right) {
            if (!squares.isEmpty(r, c)) return false;
        }
        return true;
    }
}

class Rook extends Slider {
    Rook(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) {
        return (row == toRow || col == toCol) && clearBetween(squares, row, col, toRow, toCol);
    }
}

class Bishop extends Slider {
    Bishop(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) {
        return Math.abs(toRow - row) == Math.abs(toCol - col) && clearBetween(squares, row, col, toRow, toCol);
    }
}

class Knight extends Piece {
    Knight(String side) { super(side); }

    boolean reaches(Squares squares, int row, int col, int toRow, int toCol) {
        return Math.abs(toRow - row) * Math.abs(toCol - col) == 2;
    }
}

class Board implements Squares {
    private final int size;
    private final Piece[][] grid;

    Board(int size) {
        this.size = size;
        this.grid = new Piece[size][size];
    }

    public boolean isEmpty(int row, int col) { return !inside(row, col) || grid[row][col] == null; }

    boolean place(Piece piece, int row, int col) {
        boolean secondKing = piece.isKing() && kingOf(piece.side()) != null;
        if (!inside(row, col) || !isEmpty(row, col) || secondKing) return false;
        grid[row][col] = piece;
        return true;
    }

    String move(String side, int row, int col, int toRow, int toCol) {
        if (isEmpty(row, col)) return "empty";
        if (!grid[row][col].side().equals(side)) return "not-yours";
        if (!canGo(row, col, toRow, toCol)) return "cannot";
        if (opensKing(row, col, toRow, toCol)) return "king-open";
        return shift(row, col, toRow, toCol) == null ? "moved" : "took";
    }

    List<String> movesFrom(int row, int col) {
        List<String> found = new ArrayList<>();
        if (isEmpty(row, col)) return found;
        for (int r = 0; r < size; r++) {
            for (int c = 0; c < size; c++) {
                if (canGo(row, col, r, c) && !opensKing(row, col, r, c)) found.add(r + "." + c);
            }
        }
        return found;
    }

    String state(String side) {
        boolean canMove = false;
        for (int r = 0; r < size && !canMove; r++) {
            for (int c = 0; c < size && !canMove; c++) {
                canMove = grid[r][c] != null && grid[r][c].side().equals(side) && !movesFrom(r, c).isEmpty();
            }
        }
        if (underAttack(side)) return canMove ? "check" : "mate";
        return canMove ? "safe" : "stuck";
    }

    private boolean inside(int row, int col) { return row >= 0 && row < size && col >= 0 && col < size; }

    private int[] kingOf(String side) {
        for (int r = 0; r < size; r++) {
            for (int c = 0; c < size; c++) {
                if (grid[r][c] != null && grid[r][c].isKing() && grid[r][c].side().equals(side)) return new int[] {r, c};
            }
        }
        return null;
    }

    private boolean canGo(int row, int col, int toRow, int toCol) {
        if (!inside(toRow, toCol) || (row == toRow && col == toCol)) return false;
        Piece piece = grid[row][col], there = grid[toRow][toCol];
        if (there != null && (there.isKing() || there.side().equals(piece.side()))) return false;
        return piece.reaches(this, row, col, toRow, toCol);
    }

    private boolean underAttack(String side) {
        int[] king = kingOf(side);
        if (king == null) return false;
        for (int r = 0; r < size; r++) {
            for (int c = 0; c < size; c++) {
                Piece p = grid[r][c];
                if (p != null && !p.side().equals(side) && p.reaches(this, r, c, king[0], king[1])) return true;
            }
        }
        return false;
    }

    private Piece shift(int row, int col, int toRow, int toCol) {
        Piece taken = grid[toRow][toCol];
        grid[toRow][toCol] = grid[row][col];
        grid[row][col] = null;
        return taken;
    }

    private boolean opensKing(int row, int col, int toRow, int toCol) {
        String side = grid[row][col].side();
        Piece taken = shift(row, col, toRow, toCol);
        boolean opened = underAttack(side);
        shift(toRow, toCol, row, col);
        grid[toRow][toCol] = taken;
        return opened;
    }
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
