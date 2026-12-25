import java.io.*;
import java.util.*;

public class Main {
    // node 0 is the empty tree; mark is the sum of the fingerprints of all numbers below a node
    static int[] left, right, many;
    static long[] mark;
    static int used = 1, levels = 0;

    static int insert(int root, int spot, long plus) {
        int first = used;
        for (int bit = levels; bit >= 0; bit--) {
            many[used] = many[root] + 1;
            mark[used] = mark[root] + plus;
            if (bit > 0) {
                if ((spot >> (bit - 1) & 1) == 1) {
                    left[used] = left[root];
                    right[used] = used + 1;
                    root = right[root];
                } else {
                    right[used] = right[root];
                    left[used] = used + 1;
                    root = left[root];
                }
            }
            used++;
        }
        return first;
    }

    static boolean better(int a, int b) {
        if (b < 0) return true;
        if (mark[a] == mark[b]) return false;
        for (int s = 0; s < levels; s++) {
            int c = left[a], d = left[b];
            if (mark[c] == mark[d]) {
                a = right[a];
                b = right[b];
            } else {
                a = c;
                b = d;
            }
        }
        return many[a] < many[b];
    }

    // tunnels: {u, v, w}, questions: {c, k}. Return the answers.
    static int[] kthHardest(int n, int[][] tunnels, int[][] questions) {
        int m = tunnels.length;
        int[] all = new int[m];
        for (int i = 0; i < m; i++) all[i] = tunnels[i][2];
        Arrays.sort(all);
        int kinds = 0;
        for (int i = 0; i < m; i++) if (i == 0 || all[i] != all[i - 1]) all[kinds++] = all[i];
        while (1 << levels < kinds) levels++;
        Random dice = new Random();
        long[] printOf = new long[kinds];
        for (int i = 0; i < kinds; i++) printOf[i] = dice.nextLong() ^ dice.nextLong() << 20;
        int room = 2 * (m + 1) * (levels + 1) + 2;
        left = new int[room];
        right = new int[room];
        many = new int[room];
        mark = new long[room];
        // best[0]: the dynamite is still there; best[1]: at most one tunnel is blasted
        int[][] best = new int[2][n + 1];
        Arrays.fill(best[0], -1);
        Arrays.fill(best[1], -1);
        best[0][1] = best[1][1] = 0;
        int[][] line = tunnels.clone();
        Arrays.sort(line, (a, b) -> Integer.compare(a[0], b[0]));
        for (int[] t : line) {
            int u = t[0], v = t[1];
            if (best[0][u] >= 0) {
                int spot = Arrays.binarySearch(all, 0, kinds, t[2]);  // viz: tunnel
                if (better(best[0][u], best[1][v])) best[1][v] = best[0][u];
                for (int[] b : best) {
                    int before = used;
                    int now = insert(b[u], spot, printOf[spot]);
                    if (better(now, b[v])) b[v] = now;
                    else used = before;
                }
            }
        }
        int[] answers = new int[questions.length];
        for (int j = 0; j < questions.length; j++) {
            int at = best[1][questions[j][0]], k = questions[j][1], spot = 0;
            if (at < 0 || many[at] < k) {
                answers[j] = at < 0 ? -1 : 0;
                continue;
            }
            for (int s = 0; s < levels; s++) {
                int hard = many[right[at]];
                if (k <= hard) {
                    at = right[at];
                    spot = 2 * spot + 1;
                } else {
                    k -= hard;
                    at = left[at];
                    spot = 2 * spot;
                }
            }
            answers[j] = all[spot];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[m][3], questions = new int[q][2];
        for (int[] t : tunnels) for (int k = 0; k < 3; k++) t[k] = in.nextInt();
        for (int[] x : questions) for (int k = 0; k < 2; k++) x[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : kthHardest(n, tunnels, questions)) out.append(x).append('\n');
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
