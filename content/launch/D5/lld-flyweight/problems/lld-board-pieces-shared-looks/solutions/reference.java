import java.io.*;
import java.util.*;

class Look {
    final String kind, colour;

    Look(String kind, String colour) {
        this.kind = kind;
        this.colour = colour;
    }

    String draw(int square) { return colour + "-" + kind + "@" + square; }
}

interface Artist {
    Look paint(String kind, String colour);
}

class LookBook {
    private final Artist artist;
    private final Map<String, Look> looks = new HashMap<>();

    LookBook(Artist artist) { this.artist = artist; }

    Look look(String kind, String colour) {
        return looks.computeIfAbsent(kind + " " + colour, key -> artist.paint(kind, colour));
    }
}

class Piece {
    Look look;
    int square;

    Piece(Look look, int square) {
        this.look = look;
        this.square = square;
    }
}

class Board {
    private final LookBook book;
    private final Map<String, Piece> pieces = new HashMap<>();
    private final Map<Integer, String> squares = new HashMap<>();

    Board(LookBook book) { this.book = book; }

    boolean place(String id, String kind, String colour, int square) {
        if (pieces.containsKey(id) || squares.containsKey(square)) return false;
        pieces.put(id, new Piece(book.look(kind, colour), square));
        squares.put(square, id);
        return true;
    }

    String move(String id, int square) {
        Piece piece = pieces.get(id);
        if (piece == null) return "nobody";
        String result = "moved";
        String other = squares.get(square);
        if (other != null) {
            if (pieces.get(other).look.colour.equals(piece.look.colour)) return "blocked";
            pieces.remove(other);
            result = "took " + other;
        }
        squares.remove(piece.square);
        piece.square = square;
        squares.put(square, id);
        return result;
    }

    boolean promote(String id, String kind) {
        Piece piece = pieces.get(id);
        if (piece == null) return false;
        piece.look = book.look(kind, piece.look.colour);
        return true;
    }

    String at(int square) { return squares.getOrDefault(square, "-"); }

    Look lookOf(String id) {
        Piece piece = pieces.get(id);
        return piece == null ? null : piece.look;
    }
}

// ---- The program around your classes. ----
class NotingArtist implements Artist {
    final List<String> notes = new ArrayList<>();

    public Look paint(String kind, String colour) {
        notes.add(colour + "-" + kind);
        return new Look(kind, colour);
    }
}

public class Main {
    static String yes(boolean ok) { return ok ? "yes" : "no"; }

    static String show(Board board, String id) {
        Look look = board.lookOf(id);
        for (int s = 1; s <= 64 && look != null; s++) if (id.equals(board.at(s))) return look.draw(s);
        return "-";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NotingArtist artist = new NotingArtist();
        LookBook book = new LookBook(artist);
        Board board = new Board(book);
        Map<String, Board> boards = new HashMap<>();
        boards.put("main", board);
        for (int q = in.nextInt(); q > 0; q--) {
            String line = "";
            switch (in.next()) {
                case "board" -> board = boards.computeIfAbsent(in.next(), n -> new Board(book));
                case "place" -> line = yes(board.place(in.next(), in.next(), in.next(), in.nextInt()));
                case "move" -> line = board.move(in.next(), in.nextInt());
                case "promote" -> line = yes(board.promote(in.next(), in.next()));
                case "at" -> line = board.at(in.nextInt());
                case "show" -> line = show(board, in.next());
                case "same" -> {
                    Look look = board.lookOf(in.next()), other = board.lookOf(in.next());
                    line = yes(look != null && look == other);
                }
                default -> line = artist.notes.isEmpty() ? "-" : String.join(" ", artist.notes);
            }
            if (!line.isEmpty()) out.append(line).append('\n');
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
