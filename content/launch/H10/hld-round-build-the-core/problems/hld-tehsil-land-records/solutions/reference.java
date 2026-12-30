import java.io.*;
import java.util.*;

/** A node that is dead throws this. */
class Down extends Exception {}

/** A version of a document. The text is null when the document was deleted. */
record Found(int version, String text) {}

interface Node {
    /** What this node has of the document, or null when it has never had it. */
    Found get(String doc) throws Down;

    void put(String doc, int version, String text) throws Down;
}

interface Place {
    int of(String doc);
}

class Records {
    private final List<Node> nodes;
    private final int copies;
    private final Place place;

    Records(List<Node> nodes, int copies, Place place) {
        this.nodes = nodes;
        this.copies = copies;
        this.place = place;
    }

    private int number = 0;

    private List<Node> homes(String doc) {
        List<Node> homes = new ArrayList<>();
        for (int i = 0; i < copies; i++) homes.add(nodes.get((place.of(doc) + i) % nodes.size()));
        return homes;
    }

    private boolean most(int count) { return count >= copies / 2 + 1; }

    /** Puts to every one of these homes and counts those that confirmed. */
    private int putAll(List<Node> homes, String doc, int version, String text) {
        int sure = 0;
        for (Node home : homes) {
            try {
                home.put(doc, version, text);
                sure++;
            } catch (Down e) {
                // not sure
            }
        }
        return sure;
    }

    Found read(String doc) {
        Map<Node, Integer> answers = new LinkedHashMap<>(); // home: its version
        Found newest = new Found(0, null);
        for (Node home : homes(doc)) {
            try {
                Found found = home.get(doc);
                answers.put(home, found == null ? 0 : found.version());
                if (found != null && found.version() > newest.version()) newest = found;
            } catch (Down e) {
                // no answer
            }
        }
        if (!most(answers.size())) return null;
        List<Node> behind = new ArrayList<>();
        for (Node home : answers.keySet()) if (answers.get(home) < newest.version()) behind.add(home);
        int sure = answers.size() - behind.size() + putAll(behind, doc, newest.version(), newest.text());
        return most(sure) ? newest : null;
    }

    String save(String doc, String text, int last) {
        Found found = read(doc);
        if (found == null) return "unavailable";
        if (found.version() != last) return "conflict " + found.version();
        number++;
        return (most(putAll(homes(doc), doc, number, text)) ? "saved " : "unsure ") + number;
    }
}

// ---- The program around your class: it plays the nodes, their deaths and the clerks. ----
class Machine implements Node {
    final Map<String, Found> disk = new TreeMap<>();
    boolean dead = false;
    String fate = null;

    public Found get(String doc) throws Down {
        if (dead) throw new Down();
        return disk.get(doc);
    }

    public void put(String doc, int version, String text) throws Down {
        if (dead) throw new Down();
        if (!"before".equals(fate)) disk.put(doc, new Found(version, text));
        if (fate != null) {
            dead = true;
            fate = null;
            throw new Down();
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int count = Integer.parseInt(s[0]);
        List<Machine> machines = new ArrayList<>();
        for (int i = 0; i < count; i++) machines.add(new Machine());
        Records records = new Records(new ArrayList<>(machines), Integer.parseInt(s[1]), doc -> doc.chars().sum() % count);
        Map<String, Integer> heard = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int line = 1; line < q; line++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "read" -> {
                    Found found = records.read(w[2]);
                    if (found != null) heard.put(w[1] + " " + w[2], found.version());
                    out.append(w[2]).append(" ");
                    out.append(found == null ? "unavailable" : found.version() + " " + (found.text() == null ? "-" : found.text())).append("\n");
                }
                case "save" -> {
                    String who = w[1] + " " + w[2];
                    String answer = records.save(w[2], w[3].equals("-") ? null : w[3], heard.getOrDefault(who, 0));
                    String[] a = answer.split(" ");
                    if (a[0].equals("saved") || a[0].equals("conflict")) heard.put(who, Integer.parseInt(a[1]));
                    out.append(w[2]).append(" ").append(answer).append("\n");
                }
                case "look" -> {
                    for (int i = 0; i < count; i++) {
                        out.append(i).append(machines.get(i).dead ? " dead" : " alive");
                        machines.get(i).disk.forEach((doc, found) -> out.append(" ").append(doc).append("=").append(found.version()));
                        out.append("\n");
                    }
                }
                case "die" -> machines.get(Integer.parseInt(w[1])).dead = true;
                case "back" -> {
                    machines.get(Integer.parseInt(w[1])).dead = false;
                    machines.get(Integer.parseInt(w[1])).fate = null;
                }
                default -> machines.get(Integer.parseInt(w[1])).fate = w[0];
            }
        }
        System.out.print(out);
    }
}
