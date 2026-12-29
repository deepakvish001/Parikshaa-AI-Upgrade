import java.io.*;
import java.util.*;

class Page {
    private final StringBuilder text = new StringBuilder();

    String text() { return text.toString(); }

    int insert(int at, String more) {
        int place = Math.min(at, text.length());
        text.insert(place, more);
        return place;
    }

    String remove(int at, int count) {
        int from = Math.min(at, text.length()), to = Math.min(from + count, text.length());
        String gone = text.substring(from, to);
        text.delete(from, to);
        return gone;
    }
}

interface Command {
    void run(Page page);
    void undo(Page page);
}

class Insert implements Command {
    Insert(int at, String text) {} // TODO

    public void run(Page page) {}

    public void undo(Page page) {}
}

class Erase implements Command {
    Erase(int at, int count) {}

    public void run(Page page) {}

    public void undo(Page page) {}
}

class Editor {
    Editor(Page page, int limit) {}

    void run(Command command) {}

    boolean undo() { return false; }

    boolean redo() { return false; }
}

// ---- The program around your classes. ----
class Paper {
    String colour = "white";
}

class Paint implements Command {
    private final Paper paper;
    private final String colour;
    private String old;

    Paint(Paper paper, String colour) {
        this.paper = paper;
        this.colour = colour;
    }

    public void run(Page page) {
        old = paper.colour;
        paper.colour = colour;
    }

    public void undo(Page page) { paper.colour = old; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Page page = new Page();
        Paper paper = new Paper();
        Editor editor = new Editor(page, 100);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> {
                    page = new Page();
                    paper = new Paper();
                    editor = new Editor(page, in.nextInt());
                }
                case "insert" -> editor.run(new Insert(in.nextInt(), in.next()));
                case "erase" -> editor.run(new Erase(in.nextInt(), in.nextInt()));
                case "paint" -> editor.run(new Paint(paper, in.next()));
                case "undo" -> out.append(editor.undo() ? "yes\n" : "no\n");
                case "redo" -> out.append(editor.redo() ? "yes\n" : "no\n");
                default -> out.append(page.text().isEmpty() ? "-" : page.text()).append(' ').append(paper.colour).append('\n');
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
