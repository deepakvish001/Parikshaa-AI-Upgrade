import java.io.*;
import java.util.*;

public class Main {
    // boss[i] is the boss of agent i (boss[1] = 0); limit[i] is agent i's limit. Return one answer per request {a, b, x}.
    static int[] lowestSigners(int n, int[] boss, int[] limit, int[][] requests) {
        int LOG = 16;
        int[][] up = new int[LOG][n + 1];
        int[][] best = new int[LOG][n + 1];
        for (int v = 0; v <= n; v++) {
            up[0][v] = boss[v];
            best[0][v] = v == 0 ? Integer.MAX_VALUE : limit[v];
        }
        for (int j = 1; j < LOG; j++) {
            for (int v = 0; v <= n; v++) {
                up[j][v] = up[j - 1][up[j - 1][v]];
                best[j][v] = Math.max(best[j - 1][v], best[j - 1][up[j - 1][v]]);
            }
        }
        int[] depth = new int[n + 1];
        for (int v = 2; v <= n; v++) depth[v] = depth[boss[v]] + 1;
        int[] answers = new int[requests.length];
        for (int i = 0; i < requests.length; i++) {
            int a = requests[i][0], b = requests[i][1], x = requests[i][2];
            if (depth[a] < depth[b]) {
                int t = a;
                a = b;
                b = t;
            }
            int gap = depth[a] - depth[b];
            for (int j = 0; j < LOG; j++)
                if ((gap >> j & 1) == 1) a = up[j][a];
            if (a != b) {
                for (int j = LOG - 1; j >= 0; j--)
                    if (up[j][a] != up[j][b]) {
                        a = up[j][a];
                        b = up[j][b];
                    }
                a = up[0][a];
            }
            for (int j = LOG - 1; j >= 0; j--)
                if (best[j][a] < x) a = up[j][a];  // viz: jump
            answers[i] = a == 0 ? -1 : a;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] limit = new int[n + 1];
        int[] boss = new int[n + 1];
        for (int i = 1; i <= n; i++) limit[i] = in.nextInt();
        for (int i = 2; i <= n; i++) boss[i] = in.nextInt();
        int[][] requests = new int[q][3];
        for (int[] r : requests)
            for (int k = 0; k < 3; k++) r[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : lowestSigners(n, boss, limit, requests)) out.append(answer).append('\n');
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
