import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static void put(HashMap<Long, Integer> map, long key, int value) {
        map.merge(key, value, (a, b) -> (a + b) % MOD);
    }

    // Return the number of ways modulo 998244353.
    static int countRings(int h, int w, int k, String[] floor) {
        HashMap<Long, Integer> ways = new HashMap<>();
        ways.put(0L, 1);
        for (int r = 0; r < h; r++) {
            HashMap<Long, Integer> start = new HashMap<>();
            for (Map.Entry<Long, Integer> e : ways.entrySet()) start.put(((e.getKey() >> 5) << 7) | (e.getKey() & 31), e.getValue());
            ways = start;
            for (int c = 0; c < w; c++) {
                boolean free = floor[r].charAt(c) == '.';
                boolean right = c + 1 < w && floor[r].charAt(c + 1) == '.';
                boolean down = r + 1 < h && floor[r + 1].charAt(c) == '.';
                int shift = 2 * c + 5;
                HashMap<Long, Integer> nxt = new HashMap<>();
                for (Map.Entry<Long, Integer> e : ways.entrySet()) {
                    long key = e.getKey();
                    int value = e.getValue();
                    long x = key >> shift & 3, y = key >> (shift + 2) & 3;
                    long base = key - (x << shift) - (y << (shift + 2));
                    if (!free) {
                        if (x == 0 && y == 0) put(nxt, base, value);
                    } else if (x == 0 && y == 0) {
                        if (right && down) put(nxt, base + (1L << shift) + (2L << (shift + 2)), value);
                    } else if (x == 0 || y == 0) {
                        if (down) put(nxt, base + ((x + y) << shift), value);
                        if (right) put(nxt, base + ((x + y) << (shift + 2)), value);
                    } else if (x == 1 && y == 1) {
                        int depth = 1, at = shift + 2;
                        while (depth > 0) {
                            at += 2;
                            long plug = base >> at & 3;
                            if (plug == 1) depth++;
                            if (plug == 2) depth--;
                        }
                        put(nxt, base - (1L << at), value);
                    } else if (x == 2 && y == 2) {
                        int depth = 1, at = shift;
                        while (depth > 0) {
                            at -= 2;
                            long plug = base >> at & 3;
                            if (plug == 2) depth++;
                            if (plug == 1) depth--;
                        }
                        put(nxt, base + (1L << at), value);
                    } else if (x == 2) {
                        put(nxt, base, value);
                    } else if ((key & 31) < k) {
                        put(nxt, base + 1, value);  // the two ends of one cable meet: a ring closes
                    }
                }
                ways = nxt;  // viz: tile
            }
        }
        return ways.getOrDefault((long) k, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), k = in.nextInt();
        String[] floor = new String[h];
        for (int i = 0; i < h; i++) floor[i] = in.next();
        System.out.println(countRings(h, w, k, floor));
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
