import java.io.*;
import java.util.*;

record Row(String name, int marks) {}

/** A district server. All you can do with it is next(). */
class Shard {
    static int moved = 0; // rows moved by all shards together
    private final Iterator<Row> rows;

    Shard(List<Row> rows) {
        this.rows = rows.iterator();
    }

    /** The next row, or null when no row is left. */
    Row next() {
        if (!rows.hasNext()) return null;
        moved++;
        return rows.next();
    }
}

class Toppers {
    private record Waiting(Row row, int shard) {}

    private final List<Shard> shards;
    private final PriorityQueue<Waiting> waiting = new PriorityQueue<>( // at most one a shard
            Comparator.comparingInt((Waiting w) -> -w.row().marks()).thenComparingInt(Waiting::shard));
    private final Deque<Integer> owed = new ArrayDeque<>(); // shards with no waiting row

    Toppers(List<Shard> shards) {
        this.shards = shards;
        for (int i = 0; i < shards.size(); i++) owed.add(i);
    }

    List<Row> more(int k) {
        List<Row> page = new ArrayList<>();
        while (page.size() < k) {
            while (!owed.isEmpty()) {
                int i = owed.poll();
                Row row = shards.get(i).next();
                if (row != null) waiting.add(new Waiting(row, i));
            }
            if (waiting.isEmpty()) break;
            Waiting best = waiting.poll();
            page.add(best.row());
            owed.add(best.shard());
        }
        return page;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int s = Integer.parseInt(in.readLine().trim());
        List<Shard> shards = new ArrayList<>();
        for (int i = 0; i < s; i++) {
            List<Row> rows = new ArrayList<>();
            for (String one : in.readLine().split(" ")) {
                if (one.equals("-")) continue;
                String[] part = one.split(":");
                rows.add(new Row(part[0], Integer.parseInt(part[1])));
            }
            shards.add(new Shard(rows));
        }
        Toppers toppers = new Toppers(shards);
        StringBuilder out = new StringBuilder();
        for (int i = 1 + s; i < q; i++) {
            StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
            for (Row row : toppers.more(Integer.parseInt(in.readLine().split(" ")[1]))) line.add(row.name() + ":" + row.marks());
            out.append(line).append("\nmoved ").append(Shard.moved).append("\n");
        }
        System.out.print(out);
    }
}
