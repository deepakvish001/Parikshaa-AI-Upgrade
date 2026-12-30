import java.io.*;
import java.util.*;

/** One entry of the board. The order of the board: higher score first, then the name. */
record Entry(String player, int score) implements Comparable<Entry> {
    public int compareTo(Entry other) {
        return score != other.score ? Integer.compare(other.score, score) : player.compareTo(other.player);
    }
}

/** Given: one shard. It knows only its own entries. */
class Shard {
    private final List<Entry> rows = new ArrayList<>(); // in the order of the board
    int returned = 0; // entries that read gave out

    private int before(Entry entry) {
        int i = 0;
        while (i < rows.size() && rows.get(i).compareTo(entry) < 0) i++;
        return i;
    }

    void put(String player, int score) {
        Entry entry = new Entry(player, score);
        rows.add(before(entry), entry);
    }

    void drop(String player, int score) {
        if (!rows.remove(new Entry(player, score))) throw new IllegalArgumentException("no entry " + player + " " + score);
    }

    int size() {
        return rows.size();
    }

    int higher(int score) {
        return before(new Entry("", score));
    }

    int place(String player, int score) {
        return before(new Entry(player, score));
    }

    List<Entry> read(int start, int count) {
        int from = Math.min(Math.max(0, start), rows.size());
        int length = Math.min(Math.max(0, count), rows.size() - from);
        returned += length;
        return new ArrayList<>(rows.subList(from, from + length));
    }
}

class Board {
    private final int[] cuts;
    private final List<Shard> shards;
    private final Map<String, Integer> scores = new HashMap<>();

    Board(int[] cuts, List<Shard> shards) {
        this.cuts = cuts;
        this.shards = shards;
    }

    /** The number of the shard for this score. */
    private int home(int score) {
        int home = cuts.length - 1;
        while (cuts[home] > score) home--;
        return home;
    }

    /** How many entries stand on the shards above this one. */
    private int before(int home) {
        return shards.subList(home + 1, shards.size()).stream().mapToInt(Shard::size).sum();
    }

    void setScore(String player, int score) {
        Integer old = scores.put(player, score);
        if (old != null) shards.get(home(old)).drop(player, old);
        shards.get(home(score)).put(player, score);
    }

    /** null for an unknown player. */
    Integer rank(String player) {
        Integer score = scores.get(player);
        if (score == null) return null;
        int home = home(score);
        return 1 + before(home) + shards.get(home).higher(score);
    }

    /** Up to count entries of the whole board from position start on. */
    private List<Entry> window(int start, int count) {
        List<Entry> found = new ArrayList<>();
        for (int i = shards.size() - 1; i >= 0 && found.size() < count; i--) {
            Shard shard = shards.get(i);
            if (start >= shard.size()) {
                start -= shard.size();
                continue;
            }
            found.addAll(shard.read(start, count - found.size()));
            start = 0;
        }
        return found;
    }

    List<Entry> top(int n) {
        return window(0, n);
    }

    List<Entry> around(String player, int n) {
        Integer score = scores.get(player);
        if (score == null) return List.of();
        int home = home(score);
        int position = before(home) + shards.get(home).place(player, score);
        int first = Math.max(0, position - n);
        return window(first, position + n + 1 - first);
    }
}

// ---- The program around your class. ----
public class Main {
    static String text(List<Entry> found) {
        if (found.isEmpty()) return "none";
        StringJoiner line = new StringJoiner(" ");
        for (Entry entry : found) line.add(entry.player() + ":" + entry.score());
        return line.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] cuts = Arrays.stream(in.readLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        List<Shard> shards = new ArrayList<>();
        for (int i = 0; i < cuts.length; i++) shards.add(new Shard());
        Board board = new Board(cuts.clone(), new ArrayList<>(shards));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().trim().split(" ");
            if (w[0].equals("set")) {
                board.setScore(w[1], Integer.parseInt(w[2]));
                continue;
            }
            if (w[0].equals("sizes")) {
                StringJoiner line = new StringJoiner(" ");
                for (Shard shard : shards) line.add("" + shard.size());
                out.append(line).append("\n");
                continue;
            }
            for (Shard shard : shards) shard.returned = 0;
            int allowed = 0;
            String text;
            if (w[0].equals("rank")) {
                Integer found = board.rank(w[1]);
                text = found == null ? "none" : "" + found;
            } else if (w[0].equals("top")) {
                allowed = Integer.parseInt(w[1]);
                text = text(board.top(allowed));
            } else {
                int n = Integer.parseInt(w[2]);
                allowed = 2 * n + 1;
                text = text(board.around(w[1], n));
            }
            int returned = shards.stream().mapToInt(shard -> shard.returned).sum();
            out.append(returned > allowed ? "read too much" : text).append("\n");
        }
        System.out.print(out);
    }
}
