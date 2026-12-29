import java.io.*;
import java.util.*;

class Glyph {
    private final String letter, font;

    Glyph(String letter, String font) {
        this.letter = letter;
        this.font = font;
    }

    String draw(int place) { return letter + "/" + font + "@" + place; }
}

interface Foundry {
    Glyph cast(String letter, String font);
}

class GlyphShelf {
    GlyphShelf(Foundry foundry) {} // TODO

    Glyph get(String letter, String font) { return null; }
}

class Page {
    Page(GlyphShelf shelf) {}

    void type(String letter, String font) {}

    Glyph glyphAt(int place) { return null; }

    List<String> draw() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class NotingFoundry implements Foundry {
    final List<String> notes = new ArrayList<>();

    public Glyph cast(String letter, String font) {
        notes.add(letter + ":" + font);
        return new Glyph(letter, font);
    }
}

public class Main {
    static String show(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NotingFoundry foundry = new NotingFoundry();
        GlyphShelf shelf = new GlyphShelf(foundry);
        Page page = new Page(shelf);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "type" -> page.type(in.next(), in.next());
                case "page" -> page = new Page(shelf);
                case "shelf" -> {
                    foundry = new NotingFoundry();
                    shelf = new GlyphShelf(foundry);
                    page = new Page(shelf);
                }
                case "same" -> out.append(page.glyphAt(in.nextInt()) == page.glyphAt(in.nextInt()) ? "yes\n" : "no\n");
                case "draw" -> out.append(show(page.draw())).append('\n');
                default -> out.append(show(foundry.notes)).append('\n');
            }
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
