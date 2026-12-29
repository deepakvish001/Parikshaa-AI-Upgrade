import java.io.*;
import java.util.*;

abstract class Part {
    final String name;
    Section parent;

    Part(String name) { this.name = name; }

    abstract List<Part> homeIn(Section section);

    abstract String number();

    void walk(List<Part> out) { out.add(this); }

    int place() { return homeIn(parent).indexOf(this) + 1; }
}

class Paragraph extends Part {
    Paragraph(String name) { super(name); }

    List<Part> homeIn(Section section) { return section.parent == null ? null : section.paragraphs; }

    String number() { return parent.number() + "p" + place(); }
}

class Section extends Part {
    final List<Part> paragraphs = new ArrayList<>(), sections = new ArrayList<>();

    Section(String name) { super(name); }

    List<Part> homeIn(Section section) { return section.sections; }

    String number() { return parent.parent == null ? "" + place() : parent.number() + "." + place(); }

    @Override
    void walk(List<Part> out) {
        super.walk(out);
        for (Part x : paragraphs) x.walk(out);
        for (Part x : sections) x.walk(out);
    }
}

class Document {
    private final Section top = new Section("-");
    private final Map<String, Part> parts = new HashMap<>();
    private final Map<String, Section> sections = new HashMap<>(Map.of("-", top));

    private boolean add(Part part, String under) {
        Section section = sections.get(under);
        List<Part> home = section == null ? null : part.homeIn(section);
        if (home == null || parts.containsKey(part.name)) return false;
        home.add(part);
        part.parent = section;
        parts.put(part.name, part);
        return true;
    }

    boolean addSection(String name, String under) {
        Section section = new Section(name);
        if (!add(section, under)) return false;
        sections.put(name, section);
        return true;
    }

    boolean addParagraph(String name, String under) { return add(new Paragraph(name), under); }

    boolean move(String name, String under, int place) {
        Part part = parts.get(name);
        Section section = sections.get(under);
        if (part == null || section == null) return false;
        for (Section above = section; above != null; above = above.parent) if (above == part) return false;
        List<Part> home = part.homeIn(section);
        if (home == null || place > home.size() - (home.contains(part) ? 1 : 0) + 1) return false;
        part.homeIn(part.parent).remove(part);
        home.add(place - 1, part);
        part.parent = section;
        return true;
    }

    boolean remove(String name) {
        Part part = parts.get(name);
        if (part == null) return false;
        part.homeIn(part.parent).remove(part);
        List<Part> gone = new ArrayList<>();
        part.walk(gone);
        for (Part x : gone) {
            parts.remove(x.name);
            sections.remove(x.name);
        }
        return true;
    }

    String numberOf(String name) { return parts.containsKey(name) ? parts.get(name).number() : ""; }

    List<String> outline() {
        List<Part> all = new ArrayList<>();
        top.walk(all);
        List<String> texts = new ArrayList<>();
        for (Part x : all) if (x != top) texts.add(x.number() + ":" + x.name);
        return texts;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Document> docs = new HashMap<>();
        Document doc = docs.computeIfAbsent("main", k -> new Document());
        for (int q = in.nextInt(); q > 0; q--) {
            String answer = "";
            switch (in.next()) {
                case "open" -> {
                    doc = docs.computeIfAbsent(in.next(), k -> new Document());
                    continue;
                }
                case "number" -> {
                    String number = doc.numberOf(in.next());
                    answer = number.isEmpty() ? "none" : number;
                }
                case "outline" -> {
                    List<String> texts = doc.outline();
                    answer = texts.isEmpty() ? "-" : String.join(" ", texts);
                }
                case "section" -> answer = doc.addSection(in.next(), in.next()) ? "yes" : "no";
                case "para" -> answer = doc.addParagraph(in.next(), in.next()) ? "yes" : "no";
                case "move" -> answer = doc.move(in.next(), in.next(), in.nextInt()) ? "yes" : "no";
                default -> answer = doc.remove(in.next()) ? "yes" : "no";
            }
            out.append(answer).append('\n');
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
