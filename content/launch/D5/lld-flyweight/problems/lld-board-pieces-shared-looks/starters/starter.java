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
    LookBook(Artist artist) {} // TODO

    Look look(String kind, String colour) { return null; }
}

class Board {
    Board(LookBook book) {}

    boolean place(String id, String kind, String colour, int square) { return false; }

    String move(String id, int square) { return ""; }

    boolean promote(String id, String kind) { return false; }

    String at(int square) { return "-"; }

    Look lookOf(String id) { return null; }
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
