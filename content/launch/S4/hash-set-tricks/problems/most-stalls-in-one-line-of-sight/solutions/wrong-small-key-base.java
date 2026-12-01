import java.io.*;
import java.util.*;

public class Main {
    // Bug: packs the direction as dx * 10^9 + dy. But dy can be anywhere in -10^9..10^9, a range
    // wider than 10^9, so different directions share a key: (1, 999999999) and (2, -1) both give
    // 1999999999.
    static long gcdAbs(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Long, Integer> cnt = new HashMap<>();
        int best = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong(), y = in.nextLong();
            long g = gcdAbs(x, y);
            long key = (x / g) * 1000000000L + (y / g);
            int now = cnt.merge(key, 1, Integer::sum);
            best = Math.max(best, now);
        }
        System.out.println(best);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
