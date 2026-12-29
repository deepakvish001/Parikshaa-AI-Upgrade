import java.io.*;
import java.util.*;

interface Node {
    void accept(DocVisitor visitor);
}

interface DocVisitor {
    default boolean enterSection(Section section) { return true; }
    default void leaveSection(Section section) {}
    default void visitParagraph(Paragraph paragraph) {}
    default void visitPicture(Picture picture) {}
}

class Section implements Node {
    private final String title;

    Section(String title) { this.title = title; } // TODO

    String title() { return title; }

    void add(Node node) {}

    public void accept(DocVisitor visitor) {}
}

class Paragraph implements Node {
    private final int words;

    Paragraph(int words) { this.words = words; }

    int words() { return words; }

    public void accept(DocVisitor visitor) {}
}

class Picture implements Node {
    private final String name;

    Picture(String name) { this.name = name; }

    String name() { return name; }

    public void accept(DocVisitor visitor) {}
}

class Outline implements DocVisitor {
    Outline(int depth) {}

    List<String> lines() { return new ArrayList<>(); }
}

class WordCount implements DocVisitor {
    List<String> counts() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Trace implements DocVisitor {
    final List<String> calls = new ArrayList<>();
    private final String skip;

    Trace(String skip) { this.skip = skip; }

    public boolean enterSection(Section section) {
        calls.add("<" + section.title());
        return !section.title().equals(skip);
    }

    public void leaveSection(Section section) { calls.add(">" + section.title()); }
    public void visitParagraph(Paragraph paragraph) { calls.add("p" + paragraph.words()); }
    public void visitPicture(Picture picture) { calls.add("@" + picture.name()); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<Section> docs = new ArrayList<>();
        Deque<Section> path = new ArrayDeque<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            List<String> answer = null;
            List<Section> newest = docs.subList(Math.max(0, docs.size() - 1), docs.size());
            List<Section> asked = name.startsWith("shelf") ? docs : newest;
            switch (name) {
                case "doc" -> {
                    path.clear();
                    path.push(new Section(in.next()));
                    docs.add(path.peek());
                }
                case "open" -> {
                    Section section = new Section(in.next());
                    path.peek().add(section);
                    path.push(section);
                }
                case "close" -> { if (path.size() > 1) path.pop(); }
                case "para" -> path.peek().add(new Paragraph(in.nextInt()));
                case "picture" -> path.peek().add(new Picture(in.next()));
                case "trace" -> {
                    Trace v = new Trace(in.next());
                    for (Section doc : asked) doc.accept(v);
                    answer = v.calls;
                }
                case "outline", "shelf" -> {
                    Outline v = new Outline(in.nextInt());
                    for (Section doc : asked) doc.accept(v);
                    answer = v.lines();
                }
                default -> {
                    WordCount v = new WordCount();
                    for (Section doc : asked) doc.accept(v);
                    answer = v.counts();
                }
            }
            if (answer != null) out.append(String.join(" ", answer)).append('\n');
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
