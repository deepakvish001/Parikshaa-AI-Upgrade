import java.io.*;
import java.util.*;

interface PageNode {
    String render();

    List<Element> select(String tag, String cls);

    boolean replace(PageNode old, PageNode fresh);

    PageNode copy();
}

class Text implements PageNode {
    Text(String words) {} // TODO

    public String render() { return ""; }

    public List<Element> select(String tag, String cls) { return new ArrayList<>(); }

    public boolean replace(PageNode old, PageNode fresh) { return false; }

    public PageNode copy() { return this; }
}

class Element implements PageNode {
    Element(String tag, List<String> classes) {}

    void append(PageNode node) {}

    void addClass(String cls) {}

    public String render() { return ""; }

    public List<Element> select(String tag, String cls) { return new ArrayList<>(); }

    public boolean replace(PageNode old, PageNode fresh) { return false; }

    public PageNode copy() { return this; }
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
