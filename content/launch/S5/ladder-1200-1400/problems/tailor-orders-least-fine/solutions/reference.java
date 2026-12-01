import java.io.*;
import java.util.*;

public class Main {
    // Exchange argument: order i should come before order j when t[i] * w[j] < t[j] * w[i], that is,
    // when t[i] / w[i] is smaller. Compare with cross products, never with divisions.
    static long leastFine(long[] t, long[] w) {
        int n = t.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> Long.compare(t[i] * w[j], t[j] * w[i]));
        long clock = 0, total = 0;
        for (int i : order) {
            clock += t[i];  // viz: clock
            total += w[i] * clock;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(leastFine(t, w));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
