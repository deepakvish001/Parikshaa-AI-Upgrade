import java.io.*;
import java.util.*;

interface TitleSource {
    List<String> titles(String word, int limit);
}

interface WordIndex {
    List<Integer> lookup(String word);

    String titleOf(int id);
}

interface PageServer {
    List<String> query(String word, int page);
}

class IndexTitles implements TitleSource {
    private final WordIndex index;

    IndexTitles(WordIndex index) { this.index = index; }

    public List<String> titles(String word, int limit) {
        List<String> found = new ArrayList<>();
        for (int id : index.lookup(word)) {
            if (found.size() == limit) break;
            found.add(index.titleOf(id));
        }
        return found;
    }
}

class ServerTitles implements TitleSource {
    private final PageServer server;

    ServerTitles(PageServer server) { this.server = server; }

    public List<String> titles(String word, int limit) {
        List<String> found = new ArrayList<>();
        for (int page = 0; found.size() < limit; page++) {
            List<String> group = server.query(word, page);
            found.addAll(group);
            if (group.size() < 3) break;
        }
        return new ArrayList<>(found.subList(0, Math.min(limit, found.size())));
    }
}

class SearchBox {
    private TitleSource source;
    private final int limit;
    private String last = null;
    private List<String> answer = List.of();

    SearchBox(TitleSource source, int limit) {
        this.source = source;
        this.limit = limit;
    }

    List<String> type(String word) {
        if (word.length() < 2) return new ArrayList<>();
        if (!word.equals(last)) {
            answer = source.titles(word, limit);
            last = word;
        }
        return new ArrayList<>(answer);
    }

    void switchTo(TitleSource source) {
        this.source = source;
        last = null;
    }
}

// ---- The program around your classes. ----
class Library implements WordIndex, PageServer {
    private final List<String> titles = new ArrayList<>();
    private final List<List<String>> words = new ArrayList<>();
    int calls = 0;

    void add(String title, List<String> itsWords) {
        titles.add(title);
        words.add(itsWords);
    }

    public List<Integer> lookup(String word) {
        calls++;
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < titles.size(); i++) if (words.get(i).contains(word)) ids.add(i);
        return ids;
    }

    public String titleOf(int id) {
        calls++;
        return titles.get(id);
    }

    public List<String> query(String word, int page) {
        List<Integer> ids = lookup(word);
        Collections.reverse(ids);
        List<String> group = new ArrayList<>();
        for (int i = page * 3; i < Math.min(ids.size(), page * 3 + 3); i++) group.add(titles.get(ids.get(i)));
        return group;
    }

    List<String> sorted(String word) {
        List<String> all = new ArrayList<>();
        for (int id : lookup(word)) all.add(titles.get(id));
        Collections.sort(all);
        return all;
    }
}

class HouseTitles implements TitleSource {
    private final Library library;

    HouseTitles(Library library) { this.library = library; }

    public List<String> titles(String word, int limit) {
        List<String> all = library.sorted(word);
        return new ArrayList<>(all.subList(0, Math.min(limit, all.size())));
    }
}

public class Main {
    static TitleSource source(String engine, Library library) {
        if (engine.equals("index")) return new IndexTitles(library);
        return engine.equals("server") ? new ServerTitles(library) : new HouseTitles(library);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Library library = new Library();
        SearchBox box = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "page" -> {
                    String title = in.next();
                    List<String> words = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) words.add(in.next());
                    library.add(title, words);
                }
                case "box" -> box = new SearchBox(source(in.next(), library), in.nextInt());
                case "switch" -> box.switchTo(source(in.next(), library));
                case "type" -> {
                    List<String> got = box.type(in.next());
                    out.append(got.isEmpty() ? "-" : String.join(" ", got)).append('\n');
                    if (!got.isEmpty()) got.clear();
                }
                default -> {
                    out.append(library.calls).append('\n');
                    library.calls = 0;
                }
            }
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
