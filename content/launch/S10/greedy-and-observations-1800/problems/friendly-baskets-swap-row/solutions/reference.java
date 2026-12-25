import java.io.*;
import java.util.*;

public class Main {
    // pairs holds the friendly pairs. Return the smallest reachable row.
    static int[] bestLine(int m, int[] row, int[][] pairs) {
        int end = row.length;
        boolean[][] friends = new boolean[m + 1][m + 1];
        for (int x = 1; x <= m; x++) friends[x][x] = true;
        for (int[] p : pairs) friends[p[0]][p[1]] = friends[p[1]][p[0]] = true;
        List<ArrayDeque<Integer>> where = new ArrayList<>();
        for (int x = 0; x <= m; x++) where.add(new ArrayDeque<>());
        for (int i = 0; i < end; i++) where.get(row[i]).add(i);
        int[] out = new int[end];
        for (int step = 0; step < end; step++) {
            for (int x = 1; x <= m; x++) {
                if (where.get(x).isEmpty()) continue;
                int at = where.get(x).peekFirst();
                boolean open = true;
                for (int y = 1; y <= m; y++)
                    if (!friends[x][y] && !where.get(y).isEmpty() && where.get(y).peekFirst() < at) open = false;
                if (open) {
                    out[step] = x;  // viz: take
                    where.get(x).pollFirst();
                    break;
                }
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] row = new int[n];
        for (int i = 0; i < n; i++) row[i] = in.nextInt();
        int[][] pairs = new int[k][2];
        for (int i = 0; i < k; i++) {
            pairs[i][0] = in.nextInt();
            pairs[i][1] = in.nextInt();
        }
        int[] out = bestLine(m, row, pairs);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < out.length; i++) text.append(i > 0 ? " " : "").append(out[i]);
        System.out.println(text);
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
