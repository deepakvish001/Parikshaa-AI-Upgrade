import java.io.*;
import java.util.*;

class Page {
    final String id, parent;
    String title;

    Page(String id, String parent, String title) {
        this.id = id;
        this.parent = parent;
        this.title = title;
    }
}

interface Database {
    void insert(Page page);
    void update(Page page);
    void remove(Page page);
}

class UnitOfWork {
    private final Database database;
    private final Map<String, Page> fresh = new LinkedHashMap<>();
    private final Map<String, Page> changed = new LinkedHashMap<>();
    private final Map<String, Page> removed = new LinkedHashMap<>();

    UnitOfWork(Database database) { this.database = database; }

    boolean registerNew(Page page) {
        if (fresh.containsKey(page.id) || changed.containsKey(page.id) || removed.containsKey(page.id)) return false;
        fresh.put(page.id, page);
        return true;
    }

    boolean registerChanged(Page page) {
        if (removed.containsKey(page.id)) return false;
        if (!fresh.containsKey(page.id)) changed.put(page.id, page);
        return true;
    }

    boolean registerRemoved(Page page) {
        if (removed.containsKey(page.id)) return false;
        if (fresh.remove(page.id) == null) {
            changed.remove(page.id);
            removed.put(page.id, page);
        }
        return true;
    }

    void rollback() {
        fresh.clear();
        changed.clear();
        removed.clear();
    }

    int commit() {
        int writes = fresh.size() + changed.size() + removed.size();
        Set<String> done = new HashSet<>();
        for (Page page : fresh.values()) insert(page, done);
        for (Page page : changed.values()) database.update(page);
        for (Page page : removed.values()) remove(page, done);
        rollback();
        return writes;
    }

    private void insert(Page page, Set<String> done) {
        if (!done.add(page.id)) return;
        Page parent = fresh.get(page.parent);
        if (parent != null) insert(parent, done);
        database.insert(page);
    }

    private void remove(Page page, Set<String> done) {
        if (!done.add(page.id)) return;
        for (Page other : removed.values()) if (other.parent.equals(page.id)) remove(other, done);
        database.remove(page);
    }
}

// ---- The program around your classes. ----
class WriteBook implements Database {
    int total = 0;
    final List<String> fresh = new ArrayList<>();

    private void note(String text) {
        total++;
        fresh.add(text);
    }

    public void insert(Page page) { note("+" + page.id + ":" + page.title); }
    public void update(Page page) { note("~" + page.id + ":" + page.title); }
    public void remove(Page page) { note("-" + page.id); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        WriteBook book = new WriteBook();
        UnitOfWork[] units = {new UnitOfWork(book), new UnitOfWork(book)};
        UnitOfWork unit = units[0];
        Map<String, Page> pages = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "page" -> {
                    String id = in.next();
                    pages.put(id, new Page(id, in.next(), in.next()));
                }
                case "title" -> {
                    Page page = pages.get(in.next());
                    page.title = in.next();
                }
                case "use" -> unit = units[in.nextInt() - 1];
                case "new" -> out.append(unit.registerNew(pages.get(in.next())) ? "yes\n" : "no\n");
                case "change" -> out.append(unit.registerChanged(pages.get(in.next())) ? "yes\n" : "no\n");
                case "remove" -> out.append(unit.registerRemoved(pages.get(in.next())) ? "yes\n" : "no\n");
                case "rollback" -> unit.rollback();
                case "written" -> out.append(book.total).append('\n');
                default -> {
                    out.append(unit.commit());
                    for (String text : book.fresh) out.append(' ').append(text);
                    out.append('\n');
                    book.fresh.clear();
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
