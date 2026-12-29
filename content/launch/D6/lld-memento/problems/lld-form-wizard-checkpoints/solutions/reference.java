import java.io.*;
import java.util.*;

interface Route {
    String next(String page, Map<String, String> form);
}

class Wizard {
    private static final class Checkpoint {
        private final String name, page;
        private final Map<String, String> form;

        Checkpoint(String name, String page, Map<String, String> form) {
            this.name = name;
            this.page = page;
            this.form = new TreeMap<>(form);
        }
    }

    private final Route route;
    private final List<Checkpoint> checkpoints = new ArrayList<>(); // oldest first
    private Map<String, String> form = new TreeMap<>();
    private String page;

    Wizard(Route route, String first) {
        this.route = route;
        this.page = first;
    }

    String page() { return page; }

    boolean fill(String field, String value) {
        if (page.equals("end")) return false;
        form.put(field, value);
        return true;
    }

    List<String> form() {
        List<String> result = new ArrayList<>();
        form.forEach((field, value) -> result.add(field + "=" + value));
        return result;
    }

    boolean forward() {
        if (page.equals("end")) return false;
        page = route.next(page, form);
        return true;
    }

    void mark(String name) {
        checkpoints.removeIf(c -> c.name.equals(name));
        checkpoints.add(new Checkpoint(name, page, form));
    }

    boolean goBack(String name) {
        int i = marks().indexOf(name);
        if (i < 0) return false;
        Checkpoint c = checkpoints.get(i);
        page = c.page;
        form = new TreeMap<>(c.form);
        checkpoints.subList(i + 1, checkpoints.size()).clear();
        return true;
    }

    List<String> marks() {
        List<String> names = new ArrayList<>();
        for (Checkpoint c : checkpoints) names.add(c.name);
        return names;
    }
}

// ---- The program around your classes. ----
class Ways implements Route {
    final List<String[]> rules = new ArrayList<>();
    int asked = 0;

    public String next(String page, Map<String, String> form) {
        asked++;
        for (int i = rules.size() - 1; i >= 0; i--) {
            String[] r = rules.get(i);
            if (r[0].equals(page) && (r[1].equals("any") || r[2].equals(form.get(r[1])))) return r[3];
        }
        return "end";
    }
}

public class Main {
    static String yes(boolean b) { return b ? "yes" : "no"; }

    static String list(List<String> l) { return l.isEmpty() ? "-" : String.join(" ", l); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Ways ways = new Ways();
        Wizard[] wizards = {new Wizard(ways, "start"), new Wizard(ways, "start")};
        Wizard w = wizards[0];
        for (int q = in.nextInt(); q > 0; q--) {
            String line = null;
            switch (in.next()) {
                case "way" -> ways.rules.add(new String[] {in.next(), in.next(), in.next(), in.next()});
                case "use" -> w = wizards[in.nextInt() - 1];
                case "fill" -> line = yes(w.fill(in.next(), in.next()));
                case "forward" -> line = yes(w.forward()) + " " + w.page();
                case "page" -> line = w.page();
                case "form" -> line = list(w.form());
                case "mark" -> w.mark(in.next());
                case "back" -> line = yes(w.goBack(in.next()));
                case "marks" -> line = list(w.marks());
                default -> line = "" + ways.asked;
            }
            if (line != null) out.append(line).append('\n');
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
