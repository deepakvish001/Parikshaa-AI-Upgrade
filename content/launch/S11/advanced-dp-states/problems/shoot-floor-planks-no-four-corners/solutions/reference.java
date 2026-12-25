import java.io.*;
import java.util.*;

public class Main {
    static void fillColumn(int r, int h, int here, int after, int taken, int out, int upright, List<int[]> list) {
        if (r == h) {
            list.add(new int[] {out, upright});
            return;
        }
        int bit = 1 << r;
        if ((here & bit) == 0 || (taken & bit) != 0) {
            fillColumn(r + 1, h, here, after, taken, out, upright, list);
            return;
        }
        if ((after & bit) != 0) fillColumn(r + 1, h, here, after, taken, out | bit, upright, list);
        if (r + 1 < h && (here & (bit << 1)) != 0 && (taken & (bit << 1)) == 0) fillColumn(r + 2, h, here, after, taken, out, upright | bit, list);
    }

    // floor[r] is row r, '.' or '#'. Return the number of valid plank layouts, mod 1000000007.
    static long countFloors(int h, int w, String[] floor) {
        long mod = 1000000007L;
        int[] freeCells = new int[w + 1];
        for (int c = 0; c < w; c++)
            for (int r = 0; r < h; r++)
                if (floor[r].charAt(c) == '.') freeCells[c] |= 1 << r;
        long[] ways = new long[1 << (2 * h)], nxt = new long[1 << (2 * h)];
        ways[0] = 1;
        for (int c = 0; c < w; c++) {
            int here = freeCells[c], after = freeCells[c + 1];
            int square = here & (here >> 1) & after & (after >> 1);
            List<List<int[]>> found = new ArrayList<>(Collections.nCopies(1 << h, null));
            Arrays.fill(nxt, 0);
            for (int code = 0; code < ways.length; code++) {
                if (ways[code] == 0) continue;
                int taken = code & ((1 << h) - 1), need = code >> h;
                if (found.get(taken) == null) {
                    List<int[]> list = new ArrayList<>();
                    fillColumn(0, h, here, after, taken, 0, 0, list);
                    found.set(taken, list);
                }
                for (int[] p : found.get(taken)) {
                    int out = p[0], upright = p[1];
                    if ((need & ~upright) != 0) continue;
                    int open = square & ~upright & ~out & ~(out >> 1);
                    int key = out | (open << h);
                    nxt[key] = (nxt[key] + ways[code]) % mod;
                }
            }
            long[] t = ways; ways = nxt; nxt = t;  // viz: column
        }
        return ways[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt();
        String[] floor = new String[h];
        for (int r = 0; r < h; r++) floor[r] = in.next();
        System.out.println(countFloors(h, w, floor));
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
