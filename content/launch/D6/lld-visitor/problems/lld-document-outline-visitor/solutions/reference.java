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
    private final List<Node> parts = new ArrayList<>();

    Section(String title) { this.title = title; }

    String title() { return title; }

    void add(Node node) { parts.add(node); }

    public void accept(DocVisitor visitor) {
        if (visitor.enterSection(this)) {
            for (Node part : parts) part.accept(visitor);
        }
        visitor.leaveSection(this);
    }
}

class Paragraph implements Node {
    private final int words;

    Paragraph(int words) { this.words = words; }

    int words() { return words; }

    public void accept(DocVisitor visitor) { visitor.visitParagraph(this); }
}

class Picture implements Node {
    private final String name;

    Picture(String name) { this.name = name; }

    String name() { return name; }

    public void accept(DocVisitor visitor) { visitor.visitPicture(this); }
}

class Outline implements DocVisitor {
    private final int depth;
    private final List<String> lines = new ArrayList<>();
    private final Deque<String> prefixes = new ArrayDeque<>(); // "1.2." for each open level
    private final Deque<Integer> numbers = new ArrayDeque<>(); // the last number used on it

    Outline(int depth) {
        this.depth = depth;
        prefixes.push("");
        numbers.push(0);
    }

    public boolean enterSection(Section section) {
        numbers.push(numbers.pop() + 1);
        String number = prefixes.peek() + numbers.peek();
        lines.add(number + ":" + section.title());
        prefixes.push(number + ".");
        numbers.push(0);
        return numbers.size() <= depth;
    }

    public void leaveSection(Section section) {
        prefixes.pop();
        numbers.pop();
    }

    List<String> lines() { return new ArrayList<>(lines); }
}

class WordCount implements DocVisitor {
    private final List<String> titles = new ArrayList<>();
    private final List<Integer> words = new ArrayList<>();
    private final Deque<Integer> open = new ArrayDeque<>(); // places of the sections we are inside of

    private void addWords(int more) { words.set(open.peek(), words.get(open.peek()) + more); }

    public boolean enterSection(Section section) {
        open.push(titles.size());
        titles.add(section.title());
        words.add(0);
        return true;
    }

    public void leaveSection(Section section) {
        int done = open.pop();
        if (!open.isEmpty()) addWords(words.get(done));
    }

    public void visitParagraph(Paragraph paragraph) { addWords(paragraph.words()); }

    List<String> counts() {
        List<String> all = new ArrayList<>();
        for (int i = 0; i < titles.size(); i++) all.add(titles.get(i) + "=" + words.get(i));
        return all;
    }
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
