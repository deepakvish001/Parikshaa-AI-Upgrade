import java.io.*;
import java.util.*;

public class Main {
    static int fewestWalks(int n, int[] hall, int[][] rules) {
        List<Integer>[] adj = new List[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        int[] waits = new int[n];
        for (int[] e : rules) {
            adj[e[0] - 1].add(e[1] - 1);
            waits[e[1] - 1]++;
        }
        int best = -1;
        for (int first = 1; first <= 2; first++) {
            int[] left = waits.clone();
            int[][] ready = new int[3][n];
            int[] size = new int[3];
            for (int i = 0; i < n; i++)
                if (left[i] == 0) ready[hall[i]][size[hall[i]]++] = i;
            int at = first, walks = 0, done = 0;
            while (size[1] + size[2] > 0) {
                if (size[at] == 0) {
                    at = 3 - at;
                    walks++;
                }
                int u = ready[at][--size[at]];
                done++;  // viz: job
                for (int v : adj[u])
                    if (--left[v] == 0) ready[hall[v]][size[hall[v]]++] = v;
            }
            if (done == n && (best < 0 || walks < best)) best = walks;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] hall = new int[n];
        for (int i = 0; i < n; i++) hall[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        System.out.println(fewestWalks(n, hall, rules));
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
