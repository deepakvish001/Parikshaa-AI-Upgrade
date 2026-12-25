import java.io.*;
import java.util.*;

public class Main {
    static int[] present, length, undo;
    static long score = 0;
    static int top = 0;

    static void add(int v, boolean keep) {
        if (present[v] == 1) return;
        int a = length[v - 1], b = length[v + 1], t = a + b + 1;
        if (keep) {
            undo[top++] = v;
            undo[top++] = v - a;
            undo[top++] = length[v - a];
            undo[top++] = v + b;
            undo[top++] = length[v + b];
        }
        present[v] = 1;
        score += (long) t * t - (long) a * a - (long) b * b;  // viz: add
        length[v - a] = t;
        length[v + b] = t;
    }

    static long[] linkScores(int[] badge, int[][] queries) {
        int n = badge.length, q = queries.length;
        int block = Math.max(1, (int) (n / Math.sqrt(Math.max(1, q))) + 1);
        Integer[] order = new Integer[q];
        for (int i = 0; i < q; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> {
            int a = (queries[x][0] - 1) / block, b = (queries[y][0] - 1) / block;
            return a != b ? a - b : queries[x][1] - queries[y][1];
        });
        long[] answer = new long[q];
        present = new int[n + 2];
        length = new int[n + 2];
        undo = new int[5 * (n + 2)];
        int lastBlock = -1, right = 0, edge = 0;
        for (int i : order) {
            int l = queries[i][0] - 1, r = queries[i][1];
            int current = l / block;
            if (current != lastBlock) {
                lastBlock = current;
                Arrays.fill(present, 0);
                Arrays.fill(length, 0);
                score = 0;
                edge = Math.min(n, (current + 1) * block);
                right = edge;
            }
            while (right < r) add(badge[right++], false);
            long saved = score;
            for (int p = l; p < Math.min(r, edge); p++) add(badge[p], true);
            answer[i] = score;
            while (top > 0) {
                top -= 5;
                present[undo[top]] = 0;
                length[undo[top + 3]] = undo[top + 4];
                length[undo[top + 1]] = undo[top + 2];
            }
            score = saved;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] badge = new int[n];
        for (int i = 0; i < n; i++) badge[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : linkScores(badge, queries)) out.append(x).append('\n');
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
