import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Sorted as objects (a merge sort), never Arrays.sort on long[], which special
        // tests can push into quadratic time.
        List<Long> list = new ArrayList<>(n);
        for (int i = 0; i < n; i++) list.add(in.nextLong());
        Collections.sort(list);
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = list.get(i);
        // The k-th smallest position is driven to slot k. Up to about 2 * 10^14 metres: long.
        long total = 0;
        for (int i = 0; i < n; i++) {
            long slot = i + 1;
            total += Math.abs(x[i] - slot);  // viz: pair
        }
        System.out.println(total);  // viz: done
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
