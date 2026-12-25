import java.io.*;
import java.util.*;

public class Main {
    // log[i] is 0 for a missed second. Return the number of certain seconds, or -1.
    static int certainSeconds(int n, int m, int[] log) {
        int[] low = new int[n], high = new int[n];
        for (int i = 0; i < n; i++) {
            low[i] = log[i] != 0 ? log[i] : 1;
            high[i] = log[i] != 0 ? log[i] : m;
        }
        for (int i = 1; i < n; i++) {
            low[i] = Math.max(low[i], low[i - 1] - 1);
            high[i] = Math.min(high[i], high[i - 1] + 1);
        }
        int certain = 0;
        for (int i = n - 1; i >= 0; i--) {
            if (i + 1 < n) {
                low[i] = Math.max(low[i], low[i + 1] - 1);
                high[i] = Math.min(high[i], high[i + 1] + 1);
            }
            if (low[i] > high[i]) return -1;
            certain += low[i] == high[i] ? 1 : 0;  // viz: back
        }
        return certain;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] log = new int[n];
        for (int i = 0; i < n; i++) log[i] = in.nextInt();
        System.out.println(certainSeconds(n, m, log));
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
