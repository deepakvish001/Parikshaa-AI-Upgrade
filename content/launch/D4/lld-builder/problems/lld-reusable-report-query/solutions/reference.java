import java.io.*;
import java.util.*;

class ReportQuery {
    private final String table, order;
    private final List<String> columns;
    private final List<String[]> conditions;
    private final Integer limit;

    ReportQuery(String table, List<String> columns, List<String[]> conditions, String order, Integer limit) {
        this.table = table;
        this.columns = new ArrayList<>(columns);
        this.conditions = new ArrayList<>(conditions);
        this.order = order;
        this.limit = limit;
    }

    String text() {
        StringBuilder words = new StringBuilder("select ");
        words.append(columns.isEmpty() ? "*" : String.join(", ", columns)).append(" from ").append(table);
        String link = " where ";
        for (String[] c : conditions) {
            words.append(link).append(c[0]).append(" = ").append(c[1]);
            link = " and ";
        }
        if (order != null) words.append(" order by ").append(order);
        if (limit != null) words.append(" limit ").append(limit);
        return words.toString();
    }

    List<String> columns() { return new ArrayList<>(columns); }

    QueryBuilder toBuilder() {
        QueryBuilder builder = new QueryBuilder(table);
        for (String name : columns) builder.column(name);
        for (String[] c : conditions) builder.where(c[0], c[1]);
        if (order != null) builder.orderBy(order);
        if (limit != null) builder.limit(limit);
        return builder;
    }
}

class QueryBuilder {
    private final String table;
    private final List<String> columns = new ArrayList<>();
    private final List<String[]> conditions = new ArrayList<>();
    private String order = null;
    private Integer limit = null;

    QueryBuilder(String table) { this.table = table; }

    QueryBuilder column(String name) {
        if (!columns.contains(name)) columns.add(name);
        return this;
    }

    QueryBuilder where(String column, String value) {
        conditions.add(new String[] {column, value});
        return this;
    }

    QueryBuilder orderBy(String column) {
        order = column;
        return this;
    }

    QueryBuilder limit(int count) {
        limit = count;
        return this;
    }

    ReportQuery build() {
        if (limit != null && order == null) throw new IllegalArgumentException("a limit needs an order");
        return new ReportQuery(table, columns, conditions, order, limit);
    }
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
