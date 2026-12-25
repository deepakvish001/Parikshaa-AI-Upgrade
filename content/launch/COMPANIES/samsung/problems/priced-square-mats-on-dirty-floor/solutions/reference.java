import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000L;
    static int n;
    static String[] g;
    static long[] p;
    static java.util.HashMap<Long, Long> memo = new java.util.HashMap<>();

    static long go(int pos, long depth) {
        if (pos == n * n) return 0;
        long key = depth * 64 + pos;
        Long known = memo.get(key);
        if (known != null) return known;
        int r = pos / n, c = pos % n;
        long best = FAR;
        if (((depth >> (2 * c)) & 3) != 0) {
            best = go(pos + 1, depth - (1L << (2 * c)));  // viz: skip
        } else {
            if (g[r].charAt(c) != 'x') best = go(pos + 1, depth);  // viz: bare
            for (int k = 1; k <= 3; k++) {
                int e = c + k - 1;
                if (r + k > n || e >= n || ((depth >> (2 * e)) & 3) != 0) break;
                boolean pillar = false;
                for (int i = r; i < r + k; i++)
                    for (int j = c; j <= e; j++)
                        if (g[i].charAt(j) == '#') pillar = true;
                if (pillar) break;
                if (p[k - 1] == 0) continue;
                long add = (long) (k - 1) << (2 * c);
                for (int j = c + 1; j <= e; j++) add += (long) k << (2 * j);
                best = Math.min(best, p[k - 1] + go(pos + 1, depth + add));  // viz: mat
            }
        }
        memo.put(key, best);
        return best;
    }

    static long cheapestMats(String[] floor, long[] price) {
        n = floor.length;
        g = floor;
        p = price;
        long answer = go(0, 0);
        return answer >= FAR ? -1 : answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt();
        long[] price = {in.nextLong(), in.nextLong(), in.nextLong()};
        String[] floor = new String[size];
        for (int i = 0; i < size; i++) floor[i] = in.next();
        System.out.println(cheapestMats(floor, price));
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
