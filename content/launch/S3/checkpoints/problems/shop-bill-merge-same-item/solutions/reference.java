import java.io.*;
import java.util.*;

public class Main {
    static LinkedHashMap<String, Integer> cleanBill(int n, String[] names, int[] qty) {
        LinkedHashMap<String, Integer> total = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String key = names[i].toLowerCase();
            total.merge(key, qty[i], Integer::sum);  // viz: add
        }
        total.values().removeIf(q -> q <= 0);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        int[] qty = new int[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            qty[i] = in.nextInt();
        }
        LinkedHashMap<String, Integer> rows = cleanBill(n, names, qty);
        StringBuilder out = new StringBuilder();
        out.append(rows.size()).append('\n');
        for (Map.Entry<String, Integer> row : rows.entrySet()) {
            out.append(row.getKey()).append(' ').append(row.getValue()).append('\n');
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
