import java.io.*;
import java.util.*;

public class Main {
    // grid holds '.', '#', 'L'. Return {count, biggest}.
    static int[] darkIslands(String[] grid) {
        int r = grid.length, c = grid[0].length();
        boolean[] seen = new boolean[r * c];
        int[] st = new int[r * c];
        int[] di = {-1, 1, 0, 0}, dj = {0, 0, -1, 1};
        int cnt = 0, biggest = 0;
        for (int s = 0; s < r * c; s++) {
            if (grid[s / c].charAt(s % c) == '.' || seen[s]) continue;
            seen[s] = true;
            int top = 0, sz = 0;
            st[top++] = s;
            boolean lit = false;
            while (top > 0) {
                int x = st[--top];
                int i = x / c, j = x % c;
                sz++;  // viz: take
                if (grid[i].charAt(j) == 'L') lit = true;
                for (int k = 0; k < 4; k++) {
                    int a = i + di[k], b = j + dj[k];
                    if (a >= 0 && a < r && b >= 0 && b < c && grid[a].charAt(b) != '.' && !seen[a * c + b]) {
                        seen[a * c + b] = true;
                        st[top++] = a * c + b;
                    }
                }
            }
            if (!lit) {
                cnt++;
                biggest = Math.max(biggest, sz);
            }
        }
        return new int[] {cnt, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        int[] a = darkIslands(grid);
        System.out.println(a[0] + " " + a[1]);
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
