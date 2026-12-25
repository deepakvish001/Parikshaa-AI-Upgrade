import java.io.*;
import java.util.*;

public class Main {
    // returns {twice the area, lattice points on the sides}
    static long[] measure(long[][] p) {
        long area2 = 0, border = 0;
        long[] prev = p[p.length - 1];
        for (long[] cur : p) {
            area2 += prev[0] * cur[1] - cur[0] * prev[1];
            long a = Math.abs(cur[0] - prev[0]), b = Math.abs(cur[1] - prev[1]);
            while (b != 0) {
                long r = a % b;
                a = b;
                b = r;
            }
            border += a;  // viz: side
            prev = cur;
        }
        return new long[] {Math.abs(area2), border};
    }

    // outer and pond are the corners {x, y} in order. Return the number of plants.
    static long countPlants(long[][] outer, long[][] pond) {
        long[] big = measure(outer), small = measure(pond);
        return (big[0] - big[1] - small[0] - small[1]) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[][] outer = new long[in.nextInt()][];
        for (int i = 0; i < outer.length; i++) outer[i] = new long[] {in.nextLong(), in.nextLong()};
        long[][] pond = new long[in.nextInt()][];
        for (int i = 0; i < pond.length; i++) pond[i] = new long[] {in.nextLong(), in.nextLong()};
        System.out.println(countPlants(outer, pond));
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
