import java.io.*;
import java.util.*;

record Change(String player, int score) {}

record Version(int number, int score) {}

class ScoreSheet {
    private final Map<String, List<Version>> versions = new HashMap<>();
    private final TreeMap<Integer, Integer> opened = new TreeMap<>(); // last save before the open: readers
    private int number = 0;

    void save(List<Change> changes) {
        number++;
        for (Change change : changes) {
            List<Version> own = versions.computeIfAbsent(change.player(), player -> new ArrayList<>());
            own.add(new Version(number, change.score()));
            clean(own);
        }
    }

    int open() {
        opened.merge(number, 1, Integer::sum);
        return number;
    }

    Integer read(int ticket, String player) {
        List<Version> own = kept(player);
        for (int i = own.size() - 1; i >= 0; i--) if (own.get(i).number() <= ticket) return own.get(i).score();
        return null;
    }

    void close(int ticket) {
        opened.merge(ticket, -1, (readers, gone) -> readers == 1 ? null : readers - 1);
        versions.values().forEach(this::clean);
    }

    /** Keeps the newest version and those with an open reader before the next version. */
    private void clean(List<Version> own) {
        List<Version> stay = new ArrayList<>();
        for (int i = 0; i + 1 < own.size(); i++) {
            Integer reader = opened.ceilingKey(own.get(i).number());
            if (reader != null && reader < own.get(i + 1).number()) stay.add(own.get(i));
        }
        stay.add(own.get(own.size() - 1));
        own.clear();
        own.addAll(stay);
    }

    List<Version> kept(String player) {
        return new ArrayList<>(versions.getOrDefault(player, List.of()));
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
