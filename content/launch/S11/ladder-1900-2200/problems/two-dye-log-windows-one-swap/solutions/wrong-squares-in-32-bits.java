import java.io.*;
import java.util.*;

public class Main {
    // checks holds {i, j, size}, 1-based starts. Return a pair {x, y} for every check.
    static int[][] compareWindows(int[] colours, int[][] checks) {
        Random pick = new Random();
        long[] weight = new long[100001];
        for (int v = 0; v <= 100000; v++) weight[v] = pick.nextLong();
        int n = colours.length;
        long[] ones = new long[n + 1], squares = new long[n + 1], mark = new long[n + 1];
        for (int p = 0; p < n; p++) {
            long v = colours[p];
            ones[p + 1] = ones[p] + v;
            squares[p + 1] = squares[p] + (int) v * (int) v;
            mark[p + 1] = mark[p] + weight[(int) v];
        }
        int[][] answers = new int[checks.length][];
        for (int t = 0; t < checks.length; t++) {
            int a = checks[t][0] - 1, b = checks[t][1] - 1, size = checks[t][2];
            long d1 = ones[a + size] - ones[a] - ones[b + size] + ones[b];
            long d2 = squares[a + size] - squares[a] - squares[b + size] + squares[b];
            long h = mark[a + size] - mark[a] - mark[b + size] + mark[b];
            int[] answer = {-1, -1};
            if (d1 == 0) {
                if (d2 == 0 && h == 0) answer = new int[] {0, 0};
            } else if (d2 % d1 == 0) {
                long total = d2 / d1, x = (total + d1) / 2, y = total - x;
                if ((total + d1) % 2 == 0 && x >= 1 && x <= 100000 && y >= 1 && y <= 100000 && h == weight[(int) x] - weight[(int) y])
                    answer = new int[] {(int) x, (int) y};
            }
            answers[t] = answer;  // viz: check
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] colours = new int[n];
        for (int p = 0; p < n; p++) colours[p] = in.nextInt();
        int[][] checks = new int[q][3];
        for (int[] c : checks)
            for (int k = 0; k < 3; k++) c[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : compareWindows(colours, checks)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
