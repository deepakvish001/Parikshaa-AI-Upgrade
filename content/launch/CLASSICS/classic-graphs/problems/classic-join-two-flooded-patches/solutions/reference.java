import java.io.*;
import java.util.*;

public class Main {
    static int[] around(int cell, int n, int m) {
        int r = cell / m, c = cell % m;
        return new int[] {r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
    }

    // grid has n strings of length m. Return the fewest cells to fill.
    static int minFill(int n, int m, String[] grid) {
        char[] flat = String.join("", grid).toCharArray();
        int start = 0;
        while (flat[start] != 'L') start++;
        boolean[] seen = new boolean[n * m];
        int[] queue = new int[n * m];
        int size = 0;
        seen[start] = true;
        queue[size++] = start;
        for (int i = 0; i < size; i++) {
            for (int to : around(queue[i], n, m)) {
                if (to >= 0 && flat[to] == 'L' && !seen[to]) {
                    seen[to] = true;
                    queue[size++] = to;
                }
            }
        }
        int head = 0;
        int steps = 0;
        while (head < size) {
            int end = size;
            for (; head < end; head++) {
                for (int to : around(queue[head], n, m)) {
                    if (to >= 0 && !seen[to]) {
                        if (flat[to] == 'L') return steps;
                        seen[to] = true;  // viz: spread
                        queue[size++] = to;
                    }
                }
            }
            steps++;
        }
        return steps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] grid = new String[n];
        for (int i = 0; i < n; i++) grid[i] = in.next();
        System.out.println(minFill(n, m, grid));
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
