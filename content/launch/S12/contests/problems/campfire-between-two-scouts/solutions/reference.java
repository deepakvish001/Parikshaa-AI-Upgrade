import java.io.*;
import java.util.*;

public class Main {
    // x[i], y[i] is the spot of scout i. Return the number of blocked pairs.
    static long blockedPairs(int n, long fx, long fy, long[] x, long[] y) {
        HashMap<String, Integer> seen = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            long dx = x[i] - fx, dy = y[i] - fy;
            long a = Math.abs(dx), b = Math.abs(dy);
            while (b != 0) {
                long t = a % b;
                a = b;
                b = t;
            }
            dx /= a;
            dy /= a;
            total += seen.getOrDefault((-dx) + " " + (-dy), 0);  // viz: scout
            seen.merge(dx + " " + dy, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long fx = in.nextLong(), fy = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(blockedPairs(n, fx, fy, x, y));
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
