import java.io.*;
import java.util.*;

/** What a promotion did. winner is null when no server is up. */
record Promotion(String winner, List<String> lost) {}

class Group {
    private record Write(int term, String item) {}

    private final List<String> names;
    private final Map<String, List<Write>> logs = new HashMap<>();
    private final Set<String> up;
    private String primary; // null when there is none
    private int term = 1;
    private List<Write> last = List.of(); // the log of the last primary

    Group(List<String> names) {
        this.names = names;
        up = new HashSet<>(names);
        primary = names.get(0);
        for (String name : names) logs.put(name, new ArrayList<>());
    }

    /** How many writes the two logs share from the beginning. */
    private static int common(List<Write> a, List<Write> b) {
        int n = 0;
        while (n < a.size() && n < b.size() && a.get(n).equals(b.get(n))) n++;
        return n;
    }

    private static List<String> itemsFrom(int start, List<Write> log) {
        List<String> items = new ArrayList<>();
        for (Write write : log.subList(start, log.size())) items.add(write.item());
        return items;
    }

    private static boolean moreAdvanced(List<Write> a, List<Write> b) {
        int termA = a.isEmpty() ? 0 : a.get(a.size() - 1).term();
        int termB = b.isEmpty() ? 0 : b.get(b.size() - 1).term();
        return termA != termB ? termA > termB : a.size() > b.size();
    }

    private Promotion promote() {
        primary = null;
        for (String name : names)
            if (up.contains(name) && (primary == null || moreAdvanced(logs.get(name), logs.get(primary)))) primary = name;
        if (primary == null) return new Promotion(null, List.of());
        term++;
        return new Promotion(primary, itemsFrom(common(last, logs.get(primary)), last));
    }

    boolean write(String item) {
        if (primary == null) return false;
        logs.get(primary).add(new Write(term, item));
        return true;
    }

    List<String> copy(String name, int n) {
        List<Write> mine = logs.get(name), full = logs.get(primary);
        int same = common(mine, full);
        logs.put(name, new ArrayList<>(full.subList(0, Math.min(same + n, full.size()))));
        return itemsFrom(same, mine);
    }

    Promotion crash(String name) {
        up.remove(name);
        if (!name.equals(primary)) return null;
        last = List.copyOf(logs.get(name));
        return promote();
    }

    Promotion back(String name) {
        up.add(name);
        return primary == null ? promote() : null;
    }

    List<String> log() {
        return primary == null ? List.of() : itemsFrom(0, logs.get(primary));
    }
}

// ---- The program around your class. ----
public class Main {
    static String show(List<String> items) {
        return items.isEmpty() ? "-" : String.join(" ", items);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        List<String> names = List.of(in.readLine().trim().split(" "));
        Group group = new Group(names);
        Set<String> up = new HashSet<>(names);
        String primary = names.get(0);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("write")) {
                out.append(group.write(w[1]) ? "taken" : "refused");
            } else if (w[0].equals("log")) {
                out.append("log ").append(show(group.log()));
            } else if (w[0].equals("copy")) {
                if (primary == null || w[1].equals(primary) || !up.contains(w[1])) out.append("skipped");
                else out.append(w[1] + " drops " + show(group.copy(w[1], Integer.parseInt(w[2]))));
            } else {
                boolean down = w[0].equals("crash");
                if (down) up.remove(w[1]);
                else up.add(w[1]);
                Promotion result = down ? group.crash(w[1]) : group.back(w[1]);
                out.append(w[1]).append(down ? " down" : " up");
                if (result != null) {
                    primary = result.winner();
                    out.append(", primary " + (primary == null ? "none" : primary) + ", lost " + show(result.lost()));
                }
            }
            out.append("\n");
        }
        System.out.print(out);
    }
}
