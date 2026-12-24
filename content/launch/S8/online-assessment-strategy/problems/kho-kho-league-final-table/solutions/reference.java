import java.io.*;
import java.util.*;

public class Main {
    static class Row {
        String name;
        int points;
        int diff;
        Row(String name) { this.name = name; }
    }

    // Return the teams in table order.
    static List<Row> finalTable(String[] home, int[] hs, String[] away, int[] as) {
        Map<String, Row> team = new HashMap<>();
        for (int i = 0; i < home.length; i++) {
            for (int side = 0; side < 2; side++) {
                String name = side == 0 ? home[i] : away[i];
                int mine = side == 0 ? hs[i] : as[i];
                int other = side == 0 ? as[i] : hs[i];
                int won = mine > other ? 3 : (mine == other ? 1 : 0);
                Row row = team.computeIfAbsent(name, Row::new);
                row.points += won;  // viz: add
                row.diff += mine - other;
            }
        }
        List<Row> rows = new ArrayList<>(team.values());
        rows.sort((a, b) -> {
            if (a.points != b.points) return b.points - a.points;
            if (a.diff != b.diff) return b.diff - a.diff;
            return a.name.compareTo(b.name);
        });
        return rows;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] home = new String[n], away = new String[n];
        int[] hs = new int[n], as = new int[n];
        for (int i = 0; i < n; i++) {
            home[i] = in.next();
            hs[i] = in.nextInt();
            away[i] = in.next();
            as[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (Row r : finalTable(home, hs, away, as)) out.append(r.name).append(' ').append(r.points).append(' ').append(r.diff).append('\n');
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
