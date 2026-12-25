import java.io.*;
import java.util.*;

public class Main {
    // event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
    static String answerEvents(int n, int[] t, int[] a, int[] b) {
        int[] parent = new int[n + 1];
        int[] weight = new int[n + 1];
        @SuppressWarnings("unchecked")
        HashSet<Integer>[] enemies = new HashSet[n + 1];
        for (int v = 0; v <= n; v++) {
            parent[v] = v;
            enemies[v] = new HashSet<>();
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t.length; i++) {
            int x = root(parent, a[i]), y = root(parent, b[i]);
            if (t[i] == 1) {
                if (x == y) {
                    out.append('N');
                    continue;
                }
                enemies[x].add(y);
                enemies[y].add(x);  // viz: feud
                weight[x]++;
                weight[y]++;
                out.append('Y');
            } else if (x == y) {
                out.append('Y');
            } else if (enemies[x].contains(y)) {
                out.append('N');  // viz: refuse
            } else {
                if (weight[x] < weight[y]) {
                    int s = x;
                    x = y;
                    y = s;
                }
                parent[y] = x;  // viz: merge
                weight[x] += weight[y];
                for (int other : enemies[y]) {
                    enemies[other].remove(y);
                    enemies[other].add(x);
                    enemies[x].add(other);
                }
                enemies[y] = null;
                out.append('Y');
            }
        }
        return out.toString();
    }
    static int root(int[] parent, int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] t = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(answerEvents(n, t, a, b));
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
