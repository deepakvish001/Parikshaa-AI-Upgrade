import java.io.*;
import java.util.*;

class Step {
    final String name, word;

    Step(String name, String word) {
        this.name = name;
        this.word = word;
    }
}

interface EditorCommand {
    String name();

    String run(String text, String word);
}

class Append implements EditorCommand {
    public String name() { return "append"; }

    public String run(String text, String word) { return text + word; }
}

class Cut implements EditorCommand {
    public String name() { return "cut"; }

    public String run(String text, String word) {
        int at = text.indexOf(word);
        return at < 0 ? text : text.substring(0, at);
    }
}

class Editor {
    private final Map<String, EditorCommand> commands = new TreeMap<>();
    private final Set<String> unknown = new LinkedHashSet<>();
    private String text = "";

    boolean install(EditorCommand command) {
        if (commands.containsKey(command.name())) return false;
        commands.put(command.name(), command);
        unknown.remove(command.name());
        return true;
    }

    boolean remove(String name) { return commands.remove(name) != null; }

    boolean run(List<Step> steps) {
        boolean allKnown = true;
        for (Step step : steps) {
            if (commands.containsKey(step.name)) continue;
            unknown.add(step.name);
            allKnown = false;
        }
        if (!allKnown) return false;
        for (Step step : steps) text = commands.get(step.name).run(text, step.word);
        return true;
    }

    String text() { return text; }

    List<String> names() { return new ArrayList<>(commands.keySet()); }

    List<String> unknown() { return new ArrayList<>(unknown); }
}

// ---- The program around your classes. ----
class Reverse implements EditorCommand {
    public String name() { return "reverse"; }

    public String run(String text, String word) { return new StringBuilder(text).reverse().toString(); }
}

class Stamp implements EditorCommand {
    private int runs = 0;

    public String name() { return "stamp"; }

    public String run(String text, String word) { return text + ++runs; }
}

class Tag implements EditorCommand {
    private final String name;

    Tag(String name) { this.name = name; }

    public String name() { return name; }

    public String run(String text, String word) { return name + text; }
}

public class Main {
    static EditorCommand make(String kind) {
        return switch (kind) {
            case "append" -> new Append();
            case "cut" -> new Cut();
            case "reverse" -> new Reverse();
            default -> new Stamp();
        };
    }

    static String show(List<String> got) {
        String line = got.isEmpty() ? "-" : String.join(" ", got);
        got.clear();
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Editor editor = new Editor();
        for (int q = in.nextInt(); q > 0; q--) {
            String answer = null;
            switch (in.next()) {
                case "new" -> editor = new Editor();
                case "plug" -> answer = editor.install(make(in.next())) ? "added" : "taken";
                case "tag" -> answer = editor.install(new Tag(in.next())) ? "added" : "taken";
                case "unplug" -> answer = editor.remove(in.next()) ? "removed" : "absent";
                case "run" -> {
                    List<Step> steps = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) steps.add(new Step(in.next(), in.next()));
                    answer = editor.run(steps) ? "done" : "unknown";
                }
                case "text" -> answer = editor.text().isEmpty() ? "-" : editor.text();
                case "names" -> answer = show(editor.names());
                default -> answer = show(editor.unknown());
            }
            if (answer != null) out.append(answer).append('\n');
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
