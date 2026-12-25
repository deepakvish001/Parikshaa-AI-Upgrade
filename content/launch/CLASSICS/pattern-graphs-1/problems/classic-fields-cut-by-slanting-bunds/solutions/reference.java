import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static int pieces;

    static int root(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static void join(int a, int b) {
        a = root(a);
        b = root(b);
        if (a != b) {
            parent[a] = b;
            pieces--;
        }
    }

    static int countPieces(String[] grid) {
        int n = grid.length;
        parent = new int[4 * n * n];
        for (int i = 0; i < 4 * n * n; i++) parent[i] = i;
        pieces = 4 * n * n;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int base = 4 * (r * n + c);
                int top = base, right = base + 1, bottom = base + 2, left = base + 3;
                char mark = grid[r].charAt(c);
                if (mark != '\\') {
                    join(top, left);
                    join(right, bottom);
                }
                if (mark != '/') {
                    join(top, right);
                    join(bottom, left);
                }
                if (c + 1 < n) join(right, base + 4 + 3);
                if (r + 1 < n) join(bottom, base + 4 * n);  // viz: plot
            }
        }
        return pieces;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] grid = new String[n];
        for (int i = 0; i < n; i++) grid[i] = in.next();
        System.out.println(countPieces(grid));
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
