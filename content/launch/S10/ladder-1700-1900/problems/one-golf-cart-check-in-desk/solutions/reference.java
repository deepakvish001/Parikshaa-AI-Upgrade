import java.io.*;
import java.util.*;

public class Main {
    static long lastArrival(int n, int[] a, int[] b) {
        long[] key = new long[n];
        for (int i = 0; i < n; i++) key[i] = ((long) (1000000 - b[i]) << 20) | i;
        Arrays.sort(key);
        int[] order = new int[n];
        for (int j = 0; j < n; j++) order[j] = (int) (key[j] & ((1 << 20) - 1));
        long[] reach = new long[n];
        long[] after = new long[n + 1];
        long clock = 0;
        for (int j = 0; j < n; j++) {
            clock += a[order[j]];
            reach[j] = clock + b[order[j]];
        }
        for (int j = n - 1; j >= 0; j--) after[j] = Math.max(after[j + 1], reach[j]);
        long best = Long.MAX_VALUE, before = 0;
        for (int j = 0; j < n; j++) {
            long last = Math.max(clock, Math.max(before, after[j + 1] - a[order[j]]));
            if (last < best) best = last;  // viz: try
            before = Math.max(before, reach[j]);  // viz: keep
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(lastArrival(n, a, b));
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
