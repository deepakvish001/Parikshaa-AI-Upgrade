import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Row(String name, int scene, int pay) {}

    record Card(int first, int last, int days, long total) {}

    static TreeMap<String, Card> paySheet(List<Row> rows) {
        TreeMap<String, Card> map = new TreeMap<>();
        for (String name : rows.stream().map(Row::name).distinct().collect(Collectors.toList())) {
            List<Row> mine = rows.stream().filter(r -> r.name().equals(name)).collect(Collectors.toList());
            map.put(name, new Card(mine.get(0).scene(), mine.get(mine.size() - 1).scene(), mine.size(),
                    mine.stream().mapToLong(Row::pay).sum()));
        }
        return map;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<Row> rows = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String name = in.next();
            int scene = in.nextInt();
            int pay = in.nextInt();
            rows.add(new Row(name, scene, pay));
        }
        StringBuilder out = new StringBuilder();
        for (Map.Entry<String, Card> e : paySheet(Collections.unmodifiableList(rows)).entrySet()) {
            Card c = e.getValue();
            out.append(e.getKey()).append(' ').append(c.first()).append(' ').append(c.last())
                    .append(' ').append(c.days()).append(' ').append(c.total()).append('\n');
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
