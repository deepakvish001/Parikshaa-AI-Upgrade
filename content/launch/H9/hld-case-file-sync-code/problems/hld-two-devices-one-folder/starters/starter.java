import java.io.*;
import java.util.*;

/** What push returns: "need" comes with missing, every other word with name and version. */
record Answer(String word, List<String> missing, String name, int version) {
    static Answer need(List<String> missing) {
        return new Answer("need", missing, null, 0);
    }

    static Answer of(String word, String name, int version) {
        return new Answer(word, null, name, version);
    }
}

/** One line of changes; blocks is null for a deleted file. */
record Change(int version, String name, List<String> blocks) {}

class Folder {
    Folder() {
        // TODO: the blocks, the counter, and what you must know about each file
    }

    void give(String block) {
    }

    /** blocks is null when the laptop deleted the file. */
    Answer push(String laptop, String name, int base, List<String> blocks) {
        return Answer.of("same", name, 0);
    }

    List<Change> changes(int since) {
        return new ArrayList<>();
    }
}

// ---- The program around your class: the laptops and the line. ----
class Laptop {
    private static class Copy {
        int version = 0; // the version it is based on
        List<String> blocks = null;
    }

    private final String name;
    private final Map<String, Copy> files = new TreeMap<>();
    private final Set<String> unsent = new TreeSet<>();
    private int last = 0;

    Laptop(String name) {
        this.name = name;
    }

    void change(String file, List<String> blocks) {
        files.computeIfAbsent(file, f -> new Copy()).blocks = blocks;
        unsent.add(file);
    }

    void pushAll(Folder folder, StringBuilder out) {
        for (String file : unsent) {
            Copy own = files.get(file);
            int gave = 0;
            Answer answer = folder.push(name, file, own.version, own.blocks);
            if (answer.word().equals("need")) {
                for (String block : answer.missing()) folder.give(block);
                gave = answer.missing().size();
                answer = folder.push(name, file, own.version, own.blocks);
            }
            out.append(name + " " + answer.word() + " " + answer.name() + " " + answer.version() + " gave " + gave + "\n");
        }
    }

    void sync(Folder folder, StringBuilder out) {
        pushAll(folder, out);
        unsent.clear();
        for (Change change : folder.changes(last)) {
            Copy own = files.computeIfAbsent(change.name(), f -> new Copy());
            own.version = change.version();
            own.blocks = change.blocks();
            last = change.version();
        }
        StringBuilder shown = new StringBuilder();
        files.forEach((file, own) -> {
            if (own.blocks != null) shown.append(" " + file + ":" + own.version + ":" + String.join(",", own.blocks));
        });
        out.append(name).append(" has").append(shown.isEmpty() ? " nothing" : shown).append("\n");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Folder folder = new Folder();
        Map<String, Laptop> laptops = new HashMap<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] w = in.readLine().trim().split(" ");
            Laptop laptop = laptops.computeIfAbsent(w[1], Laptop::new);
            switch (w[0]) {
                case "edit" -> laptop.change(w[2], List.of(w[3].split(",")));
                case "del" -> laptop.change(w[2], null);
                case "sync" -> laptop.sync(folder, out);
                default -> {
                    laptop.pushAll(folder, out);
                    out.append(w[1]).append(" lost\n");
                }
            }
        }
        System.out.print(out);
    }
}
