import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        final int OFF = 1000000000;
        final int W = 2000000001;
        HashSet<Long> seen = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int x = in.nextInt(), y = in.nextInt();
            // BUG: x, OFF and W are all int, so (x + OFF) * W is computed in 32 bits and wraps around
            // before it is stored in the long. Different points get the same key.
            long key = (x + OFF) * W + (y + OFF);
            seen.add(key);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int x = in.nextInt(), y = in.nextInt();
            long key = (x + OFF) * W + (y + OFF);
            out.append(seen.contains(key) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
