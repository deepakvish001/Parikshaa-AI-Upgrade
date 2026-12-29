import java.io.*;
import java.util.*;

interface Mediator {
    void changed(String name);
}

interface Rule {
    boolean allows(String value);
}

class Field {
    private final String name;
    private final Mediator mediator;
    private String value = "";
    private boolean enabled = true;

    Field(String name, Mediator mediator) {
        this.name = name;
        this.mediator = mediator;
    }

    String name() { return name; }

    String value() { return value; }

    boolean enabled() { return enabled; }

    boolean setValue(String value) {
        if (!enabled) return false;
        keep(value);
        return true;
    }

    void setEnabled(boolean on) {
        enabled = on;
        if (!on) keep("");
    }

    private void keep(String next) {
        if (next.equals(value)) return;
        value = next;
        mediator.changed(name);
    }
}

class Form implements Mediator {
    private static class Link {
        final String target, source;
        final Rule rule;

        Link(String target, String source, Rule rule) {
            this.target = target;
            this.source = source;
            this.rule = rule;
        }
    }

    private final Map<String, Field> fields = new LinkedHashMap<>();
    private final List<Link> links = new ArrayList<>();

    boolean addField(String name) { return fields.putIfAbsent(name, new Field(name, this)) == null; }

    Field field(String name) { return fields.get(name); }

    boolean addRule(String target, String source, Rule rule) {
        List<String> order = new ArrayList<>(fields.keySet());
        int from = order.indexOf(source);
        if (from < 0 || from >= order.indexOf(target)) return false;
        links.add(new Link(target, source, rule));
        refresh(target);
        return true;
    }

    public void changed(String name) {
        for (Link link : links) if (link.source.equals(name)) refresh(link.target);
    }

    private void refresh(String name) {
        boolean on = true;
        for (Link link : links)
            if (link.target.equals(name) && !link.rule.allows(fields.get(link.source).value())) on = false;
        fields.get(name).setEnabled(on);
    }
}

// ---- The program around your classes. ----
class Is implements Rule {
    private final String word;

    Is(String word) { this.word = word; }

    public boolean allows(String value) { return value.equals(word); }
}

class IsNot implements Rule {
    private final String word;

    IsNot(String word) { this.word = word; }

    public boolean allows(String value) { return !value.equals(word); }
}

class Notebook implements Mediator {
    Field probe;

    public void changed(String name) { Main.out.append("told " + Main.state(probe) + "\n"); }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static String dash(String s) { return s.isEmpty() ? "-" : s; }

    static String state(Field f) { return dash(f.value()) + (f.enabled() ? " on" : " off"); }

    static String show(Form form, Set<String> names) {
        List<String> row = new ArrayList<>();
        for (String n : names) row.add(n + "=" + (form.field(n).enabled() ? dash(form.field(n).value()) : "off"));
        return dash(String.join(" ", row));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Form[] forms = {new Form(), new Form()};
        List<Set<String>> names = List.of(new LinkedHashSet<>(), new LinkedHashSet<>());
        Notebook book = new Notebook();
        Field probe = book.probe = new Field("probe", book);
        int k = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            String c = in.next(), t;
            Form form = forms[k];
            boolean ok = false;
            switch (c) {
                case "form" -> { k = in.nextInt() - 1; continue; }
                case "show" -> { out.append(show(form, names.get(k))).append('\n'); continue; }
                case "probe_on", "probe_off" -> {
                    probe.setEnabled(c.equals("probe_on"));
                    out.append(state(probe)).append('\n');
                    continue;
                }
                case "field" -> { t = in.next(); ok = form.addField(t); names.get(k).add(t); }
                case "set" -> ok = form.field(in.next()).setValue(in.next());
                case "clear" -> ok = form.field(in.next()).setValue("");
                case "probe_set" -> ok = probe.setValue(in.next());
                case "probe_clear" -> ok = probe.setValue("");
                case "is" -> ok = form.addRule(in.next(), in.next(), new Is(in.next()));
                case "not" -> ok = form.addRule(in.next(), in.next(), new IsNot(in.next()));
                default -> ok = form.addRule(in.next(), in.next(), new IsNot(""));
            }
            out.append(ok ? "yes\n" : "no\n");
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
