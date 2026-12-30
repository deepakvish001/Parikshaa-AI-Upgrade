import java.io.*;
import java.util.*;

record Change(String player, int score) {}

record Version(int number, int score) {}

class ScoreSheet {
    ScoreSheet() {
        // TODO: the versions of each player, and the open readers
    }

    void save(List<Change> changes) {
    }

    int open() {
        return 0;
    }

    Integer read(int ticket, String player) {
        return null;
    }

    void close(int ticket) {
    }

    List<Version> kept(String player) {
        return List.of();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        ScoreSheet sheet = new ScoreSheet();
        Map<String, Integer> tickets = new HashMap<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "save" -> {
                    List<Change> changes = new ArrayList<>();
                    for (int i = 1; i < w.length; i++) {
                        String[] c = w[i].split("=");
                        changes.add(new Change(c[0], Integer.parseInt(c[1])));
                    }
                    sheet.save(changes);
                }
                case "open" -> tickets.put(w[1], sheet.open());
                case "read" -> {
                    Integer score = sheet.read(tickets.get(w[1]), w[2]);
                    out.append(score == null ? "none" : score.toString()).append('\n');
                }
                case "close" -> sheet.close(tickets.remove(w[1]));
                default -> {
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    for (Version v : sheet.kept(w[1])) line.add(v.number() + ":" + v.score());
                    out.append(w[1]).append(' ').append(line).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
