import java.io.*;
import java.util.*;

/** A row of a page: the change with this number wrote this value. */
record Row(int key, int number, int value) {}

/** A row as rows() gives it. */
record Booking(int key, int value) {}

class NewServer {
    /** The newest change known of a key. The value of a delete is null. */
    private record News(int number, Integer value) {}

    private final int start;
    private final TreeMap<Integer, News> news = new TreeMap<>();
    private final Set<Integer> arrived = new HashSet<>(); // numbers brought by change()

    NewServer(int start) {
        this.start = start;
    }

    private void keep(int number, int key, Integer value) {
        News known = news.get(key);
        if (known == null || number > known.number()) news.put(key, new News(number, value));
    }

    void page(List<Row> rows) {
        for (Row row : rows) keep(row.number(), row.key(), row.value());
    }

    void change(int number, int key, Integer value) {
        arrived.add(number);
        keep(number, key, value);
    }

    List<Integer> missing(int last) {
        List<Integer> gone = new ArrayList<>();
        for (int n = start + 1; n <= last; n++) if (!arrived.contains(n)) gone.add(n);
        return gone;
    }

    List<Booking> rows() {
        List<Booking> rows = new ArrayList<>();
        news.forEach((key, known) -> {
            if (known.value() != null) rows.add(new Booking(key, known.value()));
        });
        return rows;
    }
}

// ---- The program around your class. ----
public class Main {
    record Change(int key, Integer value) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        TreeMap<Integer, Row> old = new TreeMap<>(); // the rows of the old server
        List<Change> log = new ArrayList<>(); // all changes
        NewServer fresh = null;
        boolean moved = false, ended = false;
        List<List<Row>> pages = new ArrayList<>();
        Set<Integer> landed = new HashSet<>();
        int cursor = 0;
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            int n = w.length > 1 ? Integer.parseInt(w[1]) : 0;
            switch (w[0]) {
                case "put", "del" -> {
                    Integer value = w[0].equals("put") ? Integer.valueOf(w[2]) : null;
                    log.add(new Change(n, value));
                    if (moved) fresh.change(log.size(), n, value);
                    else if (value == null) old.remove(n);
                    else old.put(n, new Row(n, log.size(), value));
                }
                case "start" -> fresh = new NewServer(log.size());
                case "read" -> {
                    List<Row> page = old.tailMap(cursor, false).values().stream().limit(n).toList();
                    pages.add(page);
                    if (!page.isEmpty()) cursor = page.get(page.size() - 1).key();
                    if (page.size() < n) ended = true;
                }
                case "land" -> {
                    landed.add(n);
                    fresh.page(new ArrayList<>(pages.get(n - 1)));
                }
                case "send" -> fresh.change(n, log.get(n - 1).key(), log.get(n - 1).value());
                case "switch" -> {
                    if (!ended || landed.size() < pages.size()) {
                        out.append("copy not done\n");
                        break;
                    }
                    List<Integer> gone = fresh.missing(log.size());
                    moved = gone.isEmpty();
                    out.append(moved ? "switched" : "missing");
                    for (int number : gone) out.append(" ").append(number);
                    out.append("\n");
                }
                default -> {
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    if (moved) for (Booking b : fresh.rows()) line.add(b.key() + "=" + b.value());
                    else for (Row row : old.values()) line.add(row.key() + "=" + row.value());
                    out.append(line).append("\n");
                }
            }
        }
        System.out.print(out);
    }
}
