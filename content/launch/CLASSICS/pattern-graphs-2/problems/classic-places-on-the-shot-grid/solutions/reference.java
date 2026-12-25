import java.io.*;
import java.util.*;

public class Main {
    static int[] orderOf(int k, int[][] rules) {
        List<List<Integer>> after = new ArrayList<>();
        for (int x = 0; x <= k; x++) after.add(new ArrayList<>());
        int[] waiting = new int[k + 1];
        for (int[] rule : rules) {
            after.get(rule[0]).add(rule[1]);
            waiting[rule[1]]++;
        }
        int[] order = new int[k];
        int size = 0;
        for (int x = 1; x <= k; x++)
            if (waiting[x] == 0) order[size++] = x;
        int head = 0;
        while (head < size) {
            int u = order[head];  // viz: take
            head++;
            for (int v : after.get(u))
                if (--waiting[v] == 0) order[size++] = v;
        }
        return Arrays.copyOf(order, size);
    }

    // Each rule is {a, b}. Return the k x k grid, or null if it is impossible.
    static int[][] placeActors(int k, int[][] above, int[][] left) {
        int[] rows = orderOf(k, above), cols = orderOf(k, left);
        if (rows.length < k || cols.length < k) return null;
        int[] column = new int[k + 1];
        for (int j = 0; j < k; j++) column[cols[j]] = j;
        int[][] grid = new int[k][k];
        for (int i = 0; i < k; i++) grid[i][column[rows[i]]] = rows[i];
        return grid;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), r = in.nextInt(), c = in.nextInt();
        int[][] above = new int[r][2], left = new int[c][2];
        for (int[] rule : above) {
            rule[0] = in.nextInt();
            rule[1] = in.nextInt();
        }
        for (int[] rule : left) {
            rule[0] = in.nextInt();
            rule[1] = in.nextInt();
        }
        int[][] grid = placeActors(k, above, left);
        if (grid == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int[] line : grid)
                for (int j = 0; j < k; j++) out.append(line[j]).append(j + 1 < k ? ' ' : '\n');
            System.out.print(out);
        }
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
