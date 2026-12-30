import java.io.*;
import java.util.*;

record Row(int id, int price) {}

/** The ids of one page, and the cursor for the next one: null when no row comes after this page. */
record Page(List<Integer> ids, String nextCursor) {}

class Rates {
    /** The higher price first, then the smaller id. */
    private static final Comparator<Row> ORDER = Comparator.comparingInt(Row::price).reversed().thenComparingInt(Row::id);

    static Page page(List<Row> rows, int size, String cursor) {
        List<Row> order = new ArrayList<>(rows);
        if (cursor != null) {
            String[] place = cursor.split(":");
            Row last = new Row(Integer.parseInt(place[1]), Integer.parseInt(place[0]));
            order.removeIf(row -> ORDER.compare(row, last) <= 0);
        }
        order.sort(ORDER);
        List<Row> shown = order.subList(0, Math.min(size, order.size()));
        List<Integer> ids = shown.stream().map(Row::id).toList();
        if (order.size() <= size) return new Page(ids, null);
        Row last = shown.get(size - 1);
        return new Page(ids, last.price() + ":" + last.id());
    }
}

// ---- The program around your function. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int size = Integer.parseInt(in.readLine().trim());
        Map<Integer, Row> table = new LinkedHashMap<>();
        Map<String, String> cursors = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("add")) {
                int id = Integer.parseInt(word[1]);
                table.put(id, new Row(id, Integer.parseInt(word[2])));
            } else if (word[0].equals("del")) {
                table.remove(Integer.parseInt(word[1]));
            } else if (word[0].equals("first") || cursors.get(word[1]) != null) {
                String reader = word[1];
                Page page = Rates.page(new ArrayList<>(table.values()), size, word[0].equals("first") ? null : cursors.get(reader));
                String after = page.nextCursor();
                if (after != null && after.length() > 40) {
                    out.append("bad cursor\n");
                    after = null;
                }
                cursors.put(reader, after);
                StringJoiner ids = new StringJoiner(" ").setEmptyValue("-");
                for (int id : page.ids()) ids.add(String.valueOf(id));
                out.append(reader).append(' ').append(ids).append(after == null ? " end\n" : " more\n");
            }
        }
        System.out.print(out);
    }
}
