import java.io.*;
import java.util.*;

public class Main {
    // Kind i has size number g[i] (from 1), value v[i] and c[i] crates. Return the largest total earning.
    static long bestLoad(int[] sizes, int[] g, int[] v, int[] c, int[] vans) {
        int z = sizes.length;
        long[] places = new long[z];
        for (int room : vans)
            for (int s = z - 1; s >= 0; s--) {
                places[s] += room / sizes[s];
                room %= sizes[s];
            }
        List<List<long[]>> own = new ArrayList<>();  // runs {value, how many}
        for (int s = 0; s < z; s++) own.add(new ArrayList<>());
        for (int i = 0; i < g.length; i++) own.get(g[i] - 1).add(new long[] {v[i], c[i]});
        long total = 0;
        List<long[]> bundles = new ArrayList<>();
        for (int s = 0; s < z; s++) {
            List<long[]> runs = new ArrayList<>(bundles);
            runs.addAll(own.get(s));
            runs.sort((x, y) -> Long.compare(y[0], x[0]));
            long free = places[s], ratio = s + 1 < z ? sizes[s + 1] / sizes[s] : 1;
            bundles = new ArrayList<>();
            long filled = 0, worth = 0;  // the bundle that is not full yet
            for (long[] run : runs) {
                long value = run[0], many = run[1];
                long taken = Math.min(many, free);
                free -= taken;
                total += taken * value;  // viz: load
                many -= taken;
                if (filled > 0 && many > 0) {
                    long part = Math.min(many, ratio - filled);
                    filled += part;
                    worth += part * value;
                    many -= part;
                    if (filled == ratio) {
                        bundles.add(new long[] {worth, 1});
                        filled = 0;
                        worth = 0;
                    }
                }
                if (many >= ratio) {
                    bundles.add(new long[] {value * ratio, many / ratio});
                    many %= ratio;
                }
                if (many > 0) {
                    filled = many;
                    worth = many * value;
                }
            }
            if (filled > 0) bundles.add(new long[] {worth, 1});
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int z = in.nextInt(), n = in.nextInt(), m = in.nextInt();
        int[] sizes = new int[z], g = new int[n], v = new int[n], c = new int[n], vans = new int[m];
        for (int i = 0; i < z; i++) sizes[i] = in.nextInt();
        for (int i = 0; i < n; i++) {
            g[i] = in.nextInt();
            v[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        for (int i = 0; i < m; i++) vans[i] = in.nextInt();
        System.out.println(bestLoad(sizes, g, v, c, vans));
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
