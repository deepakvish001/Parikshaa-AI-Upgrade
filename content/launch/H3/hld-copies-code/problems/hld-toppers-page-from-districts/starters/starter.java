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
    private final List<Shard> shards;

    Toppers(List<Shard> shards) {
        // TODO: what do you keep between two pages?
        this.shards = shards;
    }

    List<Row> more(int k) {
        return new ArrayList<>();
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
