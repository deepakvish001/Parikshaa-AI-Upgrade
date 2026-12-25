import java.io.*;
import java.util.*;

public class Main {
    // d[i] is the distance of call i. Return {fills, passed, left}.
    static long[] tankLog(long f, long[] d) {
        long left = f, fills = 0, passed = 0;
        for (int i = 0; i < d.length; i++) {
            long need = 2 * d[i];
            if (need > f) {
                passed++;  // viz: skip
            } else {
                if (need > left) {
                    left = f;
                    fills++;
                }
                left -= need;  // viz: go
            }
        }
        return new long[] {fills, passed, left};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long f = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        long[] r = tankLog(f, d);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
