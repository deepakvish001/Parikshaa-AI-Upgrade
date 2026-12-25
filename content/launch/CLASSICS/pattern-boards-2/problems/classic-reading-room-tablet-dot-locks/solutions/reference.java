import java.io.*;
import java.util.*;

public class Main {
    static int[] ways = new int[10];

    static void walk(int at, int used, int length, int weight) {
        ways[length] += weight;
        for (int to = 0; to < 9; to++) {
            if ((used >> to & 1) != 0) continue;
            boolean over = (at / 3 + to / 3) % 2 == 0 && (at % 3 + to % 3) % 2 == 0;
            if (over && (used >> ((at + to) / 2) & 1) == 0) continue;
            walk(to, used | 1 << to, length + 1, weight);
        }
    }

    // Return how many patterns have between m and n dots.
    static long countPatterns(int m, int n) {
        if (ways[1] == 0) {
            walk(0, 1 << 0, 1, 4);
            walk(1, 1 << 1, 1, 4);  // viz: start
            walk(4, 1 << 4, 1, 1);
        }
        long total = 0;
        for (int length = m; length <= n; length++) total += ways[length];  // viz: add
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int m = in.nextInt();
            int n = in.nextInt();
            out.append(countPatterns(m, n)).append('\n');
        }
        System.out.print(out);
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
