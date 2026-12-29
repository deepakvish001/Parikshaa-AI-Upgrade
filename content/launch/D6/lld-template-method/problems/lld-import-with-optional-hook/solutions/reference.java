import java.io.*;
import java.util.*;

interface Store {
    void save(String record);

    void close(int saved);
}

abstract class Importer {
    private final Store store;

    Importer(Store store) { this.store = store; }

    final int run(List<String> rows) {
        int saved = 0;
        for (String row : rows) {
            String record = parse(row);
            if (!record.isEmpty()) record = change(record);
            if (record.isEmpty()) continue;
            store.save(record);
            saved++;
        }
        store.close(saved);
        return saved;
    }

    protected abstract String parse(String row);

    protected String change(String record) { return record; }
}

class PlainImporter extends Importer {
    PlainImporter(Store store) { super(store); }

    protected String parse(String row) { return row; }
}

class PairImporter extends Importer {
    PairImporter(Store store) { super(store); }

    protected String parse(String row) {
        int at = row.indexOf('=');
        boolean good = at > 0 && at < row.length() - 1 && at == row.lastIndexOf('=');
        return good ? row.replace('=', ':') : "";
    }
}

// ---- The program around your classes. ----
class Notebook implements Store {
    final List<String> words = new ArrayList<>();

    public void save(String record) { words.add(record); }

    public void close(int saved) { words.add("closed-" + saved); }
}

class FirstImporter extends Importer {
    FirstImporter(Store store) { super(store); }

    protected String parse(String row) { return row.substring(0, 1); }
}

class TaggedImporter extends PairImporter {
    TaggedImporter(Store store) { super(store); }

    protected String change(String record) { return "vip-" + record; }
}

class OnceImporter extends PlainImporter {
    private final Set<String> seen = new HashSet<>();

    OnceImporter(Store store) { super(store); }

    protected String change(String record) { return seen.add(record) ? record : ""; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Notebook store = new Notebook();
        Map<String, Importer> kinds = Map.of("plain", new PlainImporter(store), "pair", new PairImporter(store),
            "first", new FirstImporter(store), "tagged", new TaggedImporter(store), "once", new OnceImporter(store));
        for (int q = in.nextInt(); q > 0; q--) {
            Importer importer = kinds.get(in.next());
            List<String> rows = new ArrayList<>();
            for (int k = in.nextInt(); k > 0; k--) rows.add(in.next());
            store.words.clear();
            out.append(importer.run(rows));
            for (String word : store.words) out.append(' ').append(word);
            out.append('\n');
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
