import java.io.*;
import java.util.*;

/** What a promotion did. winner is null when no server is up. */
record Promotion(String winner, List<String> lost) {}

class Group {
    Group(List<String> names) {
        // TODO: the logs, who is up, the primary and its term
    }

    boolean write(String item) {
        return false;
    }

    List<String> copy(String name, int n) {
        return new ArrayList<>();
    }

    Promotion crash(String name) {
        return null;
    }

    Promotion back(String name) {
        return null;
    }

    List<String> log() {
        return new ArrayList<>();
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
