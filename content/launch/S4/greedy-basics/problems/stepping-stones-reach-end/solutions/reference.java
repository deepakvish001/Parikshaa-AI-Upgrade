import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // reach = the farthest stone we know we can stand on. Every stone up to reach is reachable too.
        long reach = 1;  // viz: start
        // Only a stone we can stand on (i <= reach) may push reach further. Stop once the last stone is in reach.
        for (int i = 1; i <= reach && reach < n; i++) {
            long far = i + a[i];  // viz: look
            if (far > reach) {
                reach = far;  // viz: grow
            }
        }
        System.out.println(reach >= n ? "YES" : String.valueOf(reach));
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
