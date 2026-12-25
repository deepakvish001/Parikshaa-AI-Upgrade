import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    // The place of the other end of the piece whose end is at place p.
    static int partner(int state, int p) {
        int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
        while (true) {
            int d = state >> (2 * p) & 3;
            if (d == 1) depth++;
            if (d == 2) depth--;
            if (depth == 0) return p;
            p += step;
        }
    }

    // Glue the state to its turned copy through the middle. Is the result one loop?
    static boolean oneLoop(int state, int c, boolean odd, char[] middle) {
        // nodes 0..c-1: open ends above the middle; nodes c..2c-1: open ends below it
        int[] arc = new int[2 * c], link = new int[2 * c];
        Arrays.fill(arc, -1);
        int ends = 0;
        for (int j = 0; j < c; j++) {
            if ((state >> (2 * j) & 3) != 0) {
                int other = partner(state, j);
                arc[j] = other;
                arc[2 * c - 1 - j] = 2 * c - 1 - other;
                ends += 2;
            }
        }
        int carried = -1;
        for (int j = 0; j < c; j++) {
            boolean above = arc[j] >= 0, below = arc[c + j] >= 0;
            if (!odd) {
                if (above != below) return false;
                link[j] = c + j;
                link[c + j] = j;
                continue;
            }
            if (above && below && carried >= 0) return false;
            boolean used = above || below || carried >= 0;
            if (middle[j] == (used ? '#' : '*')) return false;
            int end = above ? j : c + j;
            if (above && below) {
                link[j] = c + j;
                link[c + j] = j;
            } else if ((above || below) && carried < 0) {
                carried = end;
            } else if (above || below) {
                link[carried] = end;
                link[end] = carried;
                carried = -1;
            }
        }
        int first = 0;
        while (arc[first] < 0) first++;
        int node = first, seen = 0;
        do {
            node = link[arc[node]];
            seen += 2;
        } while (node != first);
        return seen == ends;
    }

    static char sign(String[] grid, int r, int c, int i, int j) {
        char x = grid[i].charAt(j), y = grid[r - 1 - i].charAt(c - 1 - j);
        if (x == '#' || y == '#') return '#';
        return x == '*' || y == '*' ? '*' : '.';
    }

    static void put(HashMap<Integer, Long> to, int state, long ways) {
        Long old = to.get(state);
        to.put(state, old == null ? ways : (old + ways) % MOD);
    }

    // Return the number of lanes modulo 1000000007.
    static int countLanes(int r, int c, String[] grid) {
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                if (grid[i].charAt(j) == '*' && sign(grid, r, c, i, j) == '#') return 0;
        HashMap<Integer, Long> layer = new HashMap<>();
        layer.put(0, 1L);
        for (int i = 0; i < r / 2; i++) {
            HashMap<Integer, Long> shifted = new HashMap<>();
            for (Map.Entry<Integer, Long> e : layer.entrySet()) shifted.put(e.getKey() << 2, e.getValue());
            layer = shifted;
            for (int j = 0; j < c; j++) {
                char here = sign(grid, r, c, i, j);
                int a = 2 * j, b = 2 * j + 2;
                HashMap<Integer, Long> following = new HashMap<>();
                for (Map.Entry<Integer, Long> e : layer.entrySet()) {
                    int state = e.getKey();
                    long ways = e.getValue();
                    int left = state >> a & 3, up = state >> b & 3;
                    int rest = state & ~(15 << a);
                    if (here == '#') {
                        if (left == 0 && up == 0) put(following, state, ways);
                    } else if (left == 0 && up == 0) {
                        if (here == '.') put(following, state, ways);
                        if (j < c - 1) put(following, state | 1 << a | 2 << b, ways);
                    } else if (left == 0 || up == 0) {
                        int end = left + up;
                        put(following, rest | end << a, ways);
                        if (j < c - 1) put(following, rest | end << b, ways);
                    } else if (left == 1 && up == 1) {
                        put(following, rest ^ 3 << (2 * partner(state, j + 1)), ways);
                    } else if (left == 2 && up == 2) {
                        put(following, rest ^ 3 << (2 * partner(state, j)), ways);
                    } else if (left == 2 && up == 1) {
                        put(following, rest, ways);
                    }
                }
                layer = following;  // viz: plot
            }
        }
        boolean odd = r % 2 == 1;
        char[] middle = new char[c];
        if (odd)
            for (int j = 0; j < c; j++) middle[j] = sign(grid, r, c, r / 2, j);
        long total = 0;
        for (Map.Entry<Integer, Long> e : layer.entrySet()) {
            if (e.getKey() != 0 && oneLoop(e.getKey(), c, odd, middle)) total += e.getValue();
        }
        return (int) (total % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(countLanes(r, c, grid));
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
