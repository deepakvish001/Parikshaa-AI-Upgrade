import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Long keys and Integer counts are boxed; HashMap mixes the hash bits and turns a long
        // chain into a tree, so planned collisions do not hurt it the way they hurt unordered_map.
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
        long best = 0;
        int bestC = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            int c = cnt.merge(x, 1, Integer::sum);  // viz: count
            // A higher count wins; an equal count wins only with a smaller tag.
            if (c > bestC || (c == bestC && x < best)) {
                best = x; bestC = c;  // viz: best
            }
        }
        System.out.println(best + " " + bestC);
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
