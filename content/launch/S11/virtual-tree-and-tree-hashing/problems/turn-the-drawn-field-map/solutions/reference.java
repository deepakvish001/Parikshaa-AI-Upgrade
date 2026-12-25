import java.io.*;
import java.util.*;

public class Main {
    static int leastTurn(int[] ring) {
        int i = 0, j = 1, k = 0, m = ring.length;
        while (i < m && j < m && k < m) {
            int a = ring[(i + k) % m], b = ring[(j + k) % m];
            if (a == b) {
                k++;
                continue;
            }
            if (a > b) i += k + 1;
            else j += k + 1;
            if (i == j) j++;
            k = 0;
        }
        return m > 0 ? Math.min(i, j) : 0;
    }

    static int number(HashMap<String, Integer> known, String key) {
        return known.computeIfAbsent(key, x -> known.size());
    }

    static int smallestName(int n, int[][] adj, HashMap<String, Integer> known) {
        int[] left = new int[n + 1], layer = new int[n], following = new int[n];
        int size = 0, remain = n, best = Integer.MAX_VALUE;
        for (int v = 1; v <= n; v++) {
            left[v] = adj[v].length;
            if (left[v] <= 1) layer[size++] = v;
        }
        while (remain > 2) {
            remain -= size;
            int next = 0;
            for (int i = 0; i < size; i++)
                for (int u : adj[layer[i]])
                    if (--left[u] == 1) following[next++] = u;
            int[] spare = layer;
            layer = following;
            following = spare;
            size = next;
        }
        for (int c = 0; c < size; c++) {
            int root = layer[c], tail = 1;
            int[] above = new int[n + 1], order = new int[n], name = new int[n + 1];
            order[0] = root;
            for (int i = 0; i < tail; i++) {
                int v = order[i];
                for (int u : adj[v])
                    if (u != above[v]) {
                        above[u] = v;
                        order[tail++] = u;
                    }
            }
            for (int i = n - 1; i > 0; i--) {
                int v = order[i], d = adj[v].length, at = 0;
                while (adj[v][at] != above[v]) at++;
                StringBuilder kids = new StringBuilder();
                for (int s = 1; s < d; s++) kids.append(name[adj[v][(at + s) % d]]).append(',');
                name[v] = number(known, kids.toString());
            }
            int m = adj[root].length;
            int[] ring = new int[m];
            for (int s = 0; s < m; s++) ring[s] = name[adj[root][s]];
            int turn = leastTurn(ring);
            StringBuilder code = new StringBuilder("*");
            for (int s = 0; s < m; s++) code.append(ring[(turn + s) % m]).append(',');
            int mine = number(known, code.toString());  // viz: root
            best = Math.min(best, mine);
        }
        return best;
    }

    static boolean sameDrawing(int n, int[][] first, int[][] second) {
        HashMap<String, Integer> known = new HashMap<>();
        int one = smallestName(n, first, known);
        int two = smallestName(n, second, known);
        return one == two;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder text = new StringBuilder();
        for (int t = in.nextInt(); t > 0; t--) {
            int n = in.nextInt();
            int[][][] two = new int[2][n + 1][];
            for (int[][] adj : two)
                for (int v = 1; v <= n; v++) {
                    adj[v] = new int[in.nextInt()];
                    for (int i = 0; i < adj[v].length; i++) adj[v][i] = in.nextInt();
                }
            text.append(sameDrawing(n, two[0], two[1]) ? "YES" : "NO").append('\n');
        }
        System.out.print(text);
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
