import java.io.*;
import java.util.*;

record Row(int id, int price) {}

/** The ids of one page, and the cursor for the next one: null when no row comes after this page. */
record Page(List<Integer> ids, String nextCursor) {}

class Rates {
    static Page page(List<Row> rows, int size, String cursor) {
        // TODO: the ids of this page, and the cursor for the next one
        return new Page(List.of(), null);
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
