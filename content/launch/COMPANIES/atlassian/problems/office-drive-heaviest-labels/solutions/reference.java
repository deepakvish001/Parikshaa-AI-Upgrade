import java.io.*;
import java.util.*;

public class Main {
    static List<String> top = new ArrayList<>();

    // tags[i] is "-" or labels joined by commas. Add the lines "label size" to top and return the total.
    static long heaviestLabels(int n, int k, long[] ids, long[] sizes, String[] tags) {
        HashMap<Long, Integer> latest = new HashMap<>();
        for (int i = 0; i < n; i++) latest.put(ids[i], i);  // viz: save
        long total = 0;
        HashMap<String, long[]> group = new HashMap<>();
        for (int i : latest.values()) {
            if (sizes[i] == 0) continue;
            total += sizes[i];
            if (tags[i].equals("-")) continue;
            for (String tag : tags[i].split(",")) {
                long[] g = group.computeIfAbsent(tag, t -> new long[2]);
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
        long[] ids = new long[n];
        long[] sizes = new long[n];
        String[] tags = new String[n];
        for (int i = 0; i < n; i++) {
            ids[i] = in.nextLong();
            sizes[i] = in.nextLong();
            tags[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        out.append(heaviestLabels(n, k, ids, sizes, tags)).append('\n');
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
