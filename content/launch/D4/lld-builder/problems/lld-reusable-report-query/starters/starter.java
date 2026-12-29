import java.io.*;
import java.util.*;

class ReportQuery {
    String text() { return ""; } // TODO

    List<String> columns() { return new ArrayList<>(); }

    QueryBuilder toBuilder() { return new QueryBuilder(""); }
}

class QueryBuilder {
    QueryBuilder(String table) {}

    QueryBuilder column(String name) { return this; }

    QueryBuilder where(String column, String value) { return this; }

    QueryBuilder orderBy(String column) { return this; }

    QueryBuilder limit(int count) { return this; }

    ReportQuery build() { return new ReportQuery(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, QueryBuilder> builders = new HashMap<>();
        Map<String, ReportQuery> reports = new HashMap<>();
        for (String b : List.of("a", "b", "c")) builders.put(b, new QueryBuilder("exam"));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), x = in.next();
            switch (name) {
                case "table" -> builders.put(x, new QueryBuilder(in.next()));
                case "column" -> builders.get(x).column(in.next());
                case "where" -> builders.get(x).where(in.next(), in.next());
                case "order" -> builders.get(x).orderBy(in.next());
                case "limit" -> builders.get(x).limit(in.nextInt());
                case "top" -> builders.get(x).column("marks").orderBy("marks").limit(3);
                case "build" -> {
                    String r = in.next();
                    try {
                        reports.put(r, builders.get(x).build());
                    } catch (IllegalArgumentException e) {
                        out.append("refused\n");
                    }
                }
                case "show" -> out.append(reports.containsKey(x) ? reports.get(x).text() : "none").append('\n');
                case "scribble" -> {
                    List<String> got = reports.containsKey(x) ? reports.get(x).columns() : null;
                    if (got != null) got.add("scribble");
                    out.append(got == null ? "none" : String.join(" ", got)).append('\n');
                }
                default -> {
                    String b = in.next();
                    if (reports.containsKey(x)) builders.put(b, reports.get(x).toBuilder());
                    else out.append("none\n");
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
