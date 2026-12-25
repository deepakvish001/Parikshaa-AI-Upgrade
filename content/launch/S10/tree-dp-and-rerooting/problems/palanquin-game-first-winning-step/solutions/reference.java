import java.io.*;
import java.util.*;

public class Main {
    // Road i joins u[i] and v[i]. Return the answers for villages 1..n (index 0 of the result is village 1).
    static int[] firstWinningStep(int n, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        int[] loseBelow = new int[n + 1];
        for (int at = n - 1; at >= 1; at--) {
            int c = order[at];
            if (loseBelow[c] == 0) loseBelow[parent[c]]++;  // viz: down
        }
        int[] total = loseBelow.clone();
        boolean[] parentLoses = new boolean[n + 1];
        for (int at = 1; at < n; at++) {
            int c = order[at], p = parent[c];
            int others = total[p] - (loseBelow[c] == 0 ? 1 : 0);
            if (others == 0) {
                parentLoses[c] = true;
                total[c]++;  // viz: up
            }
        }
        int[] answer = new int[n];
        for (int s = 1; s <= n; s++) {
            int best = 0;
            for (int e = head[s]; e != 0; e = next[e]) {
                int y = to[e];
                boolean loses = y == parent[s] ? parentLoses[s] : loseBelow[y] == 0;
                if (loses && (best == 0 || y < best)) best = y;
            }
            answer[s - 1] = best;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = firstWinningStep(n, u, v);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 == n ? '\n' : ' ');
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
