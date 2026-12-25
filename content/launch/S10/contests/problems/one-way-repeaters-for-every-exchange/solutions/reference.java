import java.io.*;
import java.util.*;

public class Main {
    static int[] placed, first, second;

    static void receive(int node, int count, int depth, int R) {
        if (depth == R) {
            placed[node] += count + 1;
            return;
        }
        placed[node] += count;
        if (depth + 1 > first[node]) {
            second[node] = first[node];
            first[node] = depth + 1;
        } else if (depth + 1 > second[node]) {
            second[node] = depth + 1;
        }
    }

    // Return n answers, for the exchange at tower 1, 2, ..., n.
    static int[] repeaterCounts(int n, int R, int[][] links) {
        int[] head = new int[n + 1], to = new int[2 * n], after = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int[] link : links)
            for (int side = 0; side < 2; side++) {
                to[edges] = link[1 - side];
                after[edges] = head[link[side]];
                head[link[side]] = edges++;
            }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int i = 0, size = 1; i < n; i++) {
            int u = order[i];
            for (int e = head[u]; e >= 0; e = after[e])
                if (to[e] != parent[u]) {
                    parent[to[e]] = u;
                    order[size++] = to[e];
                }
        }
        placed = new int[n + 1];
        first = new int[n + 1];
        second = new int[n + 1];
        for (int i = n - 1; i > 0; i--) {
            int u = order[i];
            receive(parent[u], placed[u], first[u], R);  // viz: up
        }
        for (int u : order)
            for (int e = head[u]; e >= 0; e = after[e]) {
                int child = to[e];
                if (child == parent[u]) continue;
                int own = first[child];
                int gave = placed[child] + (own == R ? 1 : 0);
                int share = own == R ? 0 : own + 1;
                int rest = share == first[u] ? second[u] : first[u];
                receive(child, placed[u] - gave, rest, R);  // viz: down
            }
        return Arrays.copyOfRange(placed, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int R = in.nextInt();
        int[][] links = new int[n - 1][2];
        for (int[] link : links) {
            link[0] = in.nextInt();
            link[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int value : repeaterCounts(n, R, links)) out.append(value).append(' ');
        System.out.println(out.toString().trim());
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
