import java.io.*;
import java.util.*;

/** Holds the items and writes down which pages it was asked for. */
class PageServer {
    final int pageSize;
    final List<String> items;
    final List<String> asked = new ArrayList<>();

    PageServer(int pageSize, List<String> items) {
        this.pageSize = pageSize;
        this.items = items;
    }

    List<String> fetch(int number) {
        asked.add(String.valueOf(number));
        int from = (number - 1) * pageSize;
        return new ArrayList<>(items.subList(from, Math.min(from + pageSize, items.size())));
    }
}

class PageReader {
    private final PageServer server;

    PageReader(PageServer server) { this.server = server; }

    int pageSize() { return server.pageSize; }

    int pageCount() { return (server.items.size() + server.pageSize - 1) / server.pageSize; }

    List<String> loadPage(int number) { return server.fetch(number); }
}

interface Rows {
    int size();

    String get(int index);

    List<String> take(int start, int count);
}

class PagedRows extends PageReader implements Rows {
    private final Map<Integer, List<String>> kept = new HashMap<>();

    PagedRows(PageServer server) { super(server); }

    private List<String> page(int number) { return kept.computeIfAbsent(number, this::loadPage); }

    public int size() {
        int pages = pageCount();
        return pages == 0 ? 0 : (pages - 1) * pageSize() + page(pages).size();
    }

    public String get(int index) {
        List<String> found = take(index, 1);
        return found.isEmpty() ? "none" : found.get(0);
    }

    public List<String> take(int start, int count) {
        int size = pageSize(), end = Math.min(start + count, pageCount() * size);
        List<String> items = new ArrayList<>();
        for (int place = start; place < end; place++) {
            List<String> page = page(place / size + 1);
            if (place % size < page.size()) items.add(page.get(place % size));
        }
        return items;
    }
}

// ---- The program around your classes. ----
public class Main {
    static String oldProgram(PageReader reader, int number) { return String.join(" ", reader.loadPage(number)); }

    static String show(List<String> list) { return list.isEmpty() ? "-" : String.join(" ", list); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PageServer> servers = new HashMap<>();
        Map<String, PagedRows> all = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            Rows rows = all.get(who);
            switch (name) {
                case "open" -> {
                    int size = in.nextInt();
                    List<String> items = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) items.add(in.next());
                    servers.put(who, new PageServer(size, items));
                    all.put(who, new PagedRows(servers.get(who)));
                }
                case "size" -> out.append(rows.size()).append('\n');
                case "get" -> out.append(rows.get(in.nextInt())).append('\n');
                case "take" -> {
                    List<String> got = rows.take(in.nextInt(), in.nextInt());
                    out.append(show(got)).append('\n');
                    got.clear();
                }
                case "page" -> out.append(oldProgram(all.get(who), in.nextInt())).append('\n');
                default -> {
                    out.append(show(servers.get(who).asked)).append('\n');
                    servers.get(who).asked.clear();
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
