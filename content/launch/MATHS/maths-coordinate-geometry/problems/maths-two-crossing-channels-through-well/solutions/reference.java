import java.io.*;
import java.util.*;

public class Main {
    static String lineOf(long dx, long dy) {
        long a = Math.abs(dx), b = Math.abs(dy);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        dx /= a;
        dy /= a;
        if (dx < 0 || (dx == 0 && dy < 0)) {
            dx = -dx;
            dy = -dy;
        }
        return dx + " " + dy;
    }

    static int mostTrees(long wx, long wy, long[] x, long[] y) {
        java.util.HashMap<String, Integer> seen = new java.util.HashMap<>();
        for (int i = 0; i < x.length; i++) {
            seen.merge(lineOf(x[i] - wx, y[i] - wy), 1, Integer::sum);  // viz: tree
        }
        int best = 0;
        for (java.util.Map.Entry<String, Integer> e : seen.entrySet()) {
            String[] p = e.getKey().split(" ");
            String other = lineOf(-Long.parseLong(p[1]), Long.parseLong(p[0]));
            best = Math.max(best, e.getValue() + seen.getOrDefault(other, 0));
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long wx = in.nextLong(), wy = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(mostTrees(wx, wy, x, y));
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
