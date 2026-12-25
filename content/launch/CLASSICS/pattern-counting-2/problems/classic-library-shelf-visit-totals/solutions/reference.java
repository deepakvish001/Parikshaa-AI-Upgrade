import java.io.*;
import java.util.*;

public class Main {
    // Return a map from name to total; a TreeMap keeps the names sorted.
    static TreeMap<String, Long> visitTotals(int n, long[] visits, String[] names) {
        TreeMap<String, Long> total = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            String name = names[i];
            for (int end = 1; end <= name.length(); end++) {
                if (end == name.length() || name.charAt(end) == '.') {
                    total.merge(name.substring(0, end), visits[i], Long::sum);  // viz: add
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] visits = new long[n];
        String[] names = new String[n];
        for (int i = 0; i < n; i++) {
            visits[i] = in.nextLong();
            names[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        for (Map.Entry<String, Long> entry : visitTotals(n, visits, names).entrySet()) {
            out.append(entry.getValue()).append(' ').append(entry.getKey()).append('\n');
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
