import java.io.*;
import java.util.*;

interface PageNode {
    String render();

    List<Element> select(String tag, String cls);

    boolean replace(PageNode old, PageNode fresh);

    PageNode copy();
}

class Text implements PageNode {
    private final String words;

    Text(String words) { this.words = words; }

    public String render() { return words; }

    public List<Element> select(String tag, String cls) { return List.of(); }

    public boolean replace(PageNode old, PageNode fresh) { return false; }

    public PageNode copy() { return new Text(words); }
}

class Element implements PageNode {
    private final String tag;
    private final List<String> classes;
    private final List<PageNode> nodes = new ArrayList<>();

    Element(String tag, List<String> classes) {
        this.tag = tag;
        this.classes = new ArrayList<>(classes);
    }

    void append(PageNode node) { nodes.add(node); }

    void addClass(String cls) {
        if (!classes.contains(cls)) classes.add(cls);
    }

    public String render() {
        StringBuilder out = new StringBuilder("<" + tag);
        if (!classes.isEmpty()) out.append(" class=\"").append(String.join(" ", classes)).append('"');
        out.append('>');
        for (PageNode n : nodes) out.append(n.render());
        return out.append("</").append(tag).append('>').toString();
    }

    public List<Element> select(String tag, String cls) {
        List<Element> found = new ArrayList<>();
        if ((tag.equals("*") || tag.equals(this.tag)) && (cls.equals("*") || classes.contains(cls))) found.add(this);
        for (PageNode n : nodes) found.addAll(n.select(tag, cls));
        return found;
    }

    public boolean replace(PageNode old, PageNode fresh) {
        for (int i = 0; i < nodes.size(); i++) {
            if (nodes.get(i) == old) {
                nodes.set(i, fresh.copy());
                return true;
            }
            if (nodes.get(i).replace(old, fresh)) return true;
        }
        return false;
    }

    public PageNode copy() {
        Element twin = new Element(tag, classes);
        for (PageNode n : nodes) twin.append(n.copy());
        return twin;
    }
}

// ---- The program around your classes. ----
class Frame implements PageNode {
    PageNode inner = null;

    public String render() { return "{" + (inner == null ? "" : inner.render()) + "}"; }

    public List<Element> select(String tag, String cls) { return inner == null ? List.of() : inner.select(tag, cls); }

    public boolean replace(PageNode old, PageNode fresh) {
        if (inner == null) return false;
        if (inner != old) return inner.replace(old, fresh);
        inner = fresh.copy();
        return true;
    }

    public PageNode copy() {
        Frame twin = new Frame();
        twin.inner = inner == null ? null : inner.copy();
        return twin;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PageNode> nodes = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            PageNode node = nodes.get(key);
            if (node == null) {
                PageNode parent = nodes.get(in.next());
                if (name.equals("element")) {
                    String tag = in.next(), list = in.next();
                    List<String> classes = new ArrayList<>();
                    if (!list.equals("-")) classes.addAll(Arrays.asList(list.split(",")));
                    node = new Element(tag, classes);
                    classes.add("late");
                } else {
                    node = name.equals("text") ? new Text(in.next()) : new Frame();
                }
                nodes.put(key, node);
                if (parent instanceof Element) ((Element) parent).append(node);
                if (parent instanceof Frame) ((Frame) parent).inner = node;
            } else if (name.equals("render")) {
                out.append(node.render()).append('\n');
            } else if (name.equals("replace")) {
                out.append(node.replace(nodes.get(in.next()), nodes.get(in.next())) ? "replaced\n" : "absent\n");
            } else {
                List<Element> found = node.select(in.next(), in.next());
                String extra = name.equals("mark") ? in.next() : null;
                out.append(found.size()).append('\n');
                for (Element e : found) {
                    if (extra != null) e.addClass(extra);
                    else out.append(e.render()).append('\n');
                }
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
