import java.io.*;
import java.util.*;

public class Main {
    static List<String> top = new ArrayList<>();

    // labels[i] is a path like "a/b/c". Add the lines "label size" to top and return the total.
    static long heaviestLabels(int n, int k, long[] sizes, String[] labels) {
        long total = 0;
        HashMap<String, long[]> group = new HashMap<>();
        for (int i = 0; i < n; i++) {
            total += sizes[i];
            for (int end = 0; end <= labels[i].length(); end++) {
                if (end < labels[i].length() && labels[i].charAt(end) != '/') continue;
                long[] g = group.computeIfAbsent(labels[i].substring(0, end), t -> new long[2]);
                g[0] += sizes[i];  // viz: add
                g[1]++;
            }
        }
        List<String> order = new ArrayList<>(group.keySet());
        order.sort((a, b) -> {
            long[] x = group.get(a);
            long[] y = group.get(b);
            if (x[0] != y[0]) return Long.compare(y[0], x[0]);
            if (x[1] != y[1]) return Long.compare(x[1], y[1]);
            return a.compareTo(b);
        });
        for (int i = 0; i < order.size() && i < k; i++) top.add(order.get(i) + " " + group.get(order.get(i))[0]);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] sizes = new long[n];
        String[] labels = new String[n];
        for (int i = 0; i < n; i++) {
            sizes[i] = in.nextLong();
            labels[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        out.append(heaviestLabels(n, k, sizes, labels)).append('\n');
        for (String row : top) out.append(row).append('\n');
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
