import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // grid holds rows of equal length. Return true if a ring exists.
    static boolean hasRing(String[] grid) {
        int h = grid.length, w = grid[0].length();
        int[] parent = new int[h * w];
        for (int i = 0; i < h * w; i++) parent[i] = i;
        for (int r = 0; r < h; r++) {
            for (int c = 0; c < w; c++) {
                int a = r * w + c;
                for (int side = 0; side < 2; side++) {
                    int x = r + side, y = c + 1 - side;
                    if (x >= h || y >= w || grid[x].charAt(y) != grid[r].charAt(c)) continue;
                    int b = x * w + y;
                    int ra = root(parent, a), rb = root(parent, b);  // viz: join
                    if (ra == rb) return true;
                    parent[ra] = rb;
                }
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt();
        in.nextInt();
        String[] grid = new String[h];
        for (int i = 0; i < h; i++) grid[i] = in.next();
        System.out.println(hasRing(grid) ? "YES" : "NO");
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
