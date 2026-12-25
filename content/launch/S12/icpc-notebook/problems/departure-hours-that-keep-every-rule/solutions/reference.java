import java.io.*;
import java.util.*;

public class Main {
    static int width;
    static ArrayList<ArrayList<Integer>> edges;

    static int lit(int boat, int a) {
        a = Math.max(1, Math.min(width, a));
        return 2 * (boat * width + a - 1);
    }

    static void either(int x, int y) {
        edges.get(x ^ 1).add(y);
        edges.get(y ^ 1).add(x);
    }

    // windows[i] = {lo, hi} of boat i + 1. rules hold {type, u, v, s}. Return the hours, or an empty array.
    static int[] departures(int n, int K, int[][] windows, int[][] rules) {
        width = K + 1;
        int total = 2 * n * width;
        edges = new ArrayList<>();
        for (int x = 0; x < total; x++) edges.add(new ArrayList<>());
        for (int i = 0; i < n; i++) {
            int lo = windows[i][0], hi = windows[i][1];
            either(lit(i, lo), lit(i, lo));
            either(lit(i, hi + 1) ^ 1, lit(i, hi + 1) ^ 1);
            for (int a = 1; a < width; a++) either(lit(i, a + 1) ^ 1, lit(i, a));
        }
        for (int[] r : rules) {
            int kind = r[0], u = r[1] - 1, v = r[2] - 1, s = r[3];
            for (int a = 1; a <= K; a++) {
                if (kind == 1) either(lit(u, a) ^ 1, lit(v, s - a + 1) ^ 1);
                else if (kind == 2) either(lit(u, a + 1), lit(v, s - a));
                else either(lit(v, a) ^ 1, lit(u, a + s));
            }
        }
        int[] low = new int[total], seen = new int[total], comp = new int[total], stack = new int[total];
        int[] at = new int[total], work = new int[total];
        Arrays.fill(comp, -1);
        int clock = 0, parts = 0, top = 0;
        for (int root = 0; root < total; root++) {
            if (seen[root] != 0) continue;
            int deep = 0;
            work[deep++] = root;
            while (deep > 0) {
                int x = work[deep - 1];
                if (seen[x] == 0) {
                    seen[x] = low[x] = ++clock;
                    stack[top++] = x;
                }
                if (at[x] < edges.get(x).size()) {
                    int y = edges.get(x).get(at[x]++);
                    if (seen[y] == 0) work[deep++] = y;
                    else if (comp[y] < 0) low[x] = Math.min(low[x], seen[y]);
                    continue;
                }
                deep--;
                if (low[x] == seen[x]) {
                    int y;
                    do {
                        y = stack[--top];
                        comp[y] = parts;
                    } while (y != x);
                    parts++;
                }
                if (deep > 0) low[work[deep - 1]] = Math.min(low[work[deep - 1]], low[x]);
            }
        }
        int[] hours = new int[n];
        for (int i = 0; i < n; i++)
            for (int a = 1; a <= width; a++) {
                int x = lit(i, a);
                if (comp[x] == comp[x ^ 1]) return new int[0];
                if (comp[x] < comp[x ^ 1]) hours[i] = a;  // viz: hour
            }
        return hours;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), m = in.nextInt();
        int[][] windows = new int[n][2], rules = new int[m][4];
        for (int[] w : windows) { w[0] = in.nextInt(); w[1] = in.nextInt(); }
        for (int[] r : rules)
            for (int k = 0; k < 4; k++) r[k] = in.nextInt();
        int[] hours = departures(n, K, windows, rules);
        if (hours.length == 0) {
            System.out.println("NO");
        } else {
            StringBuilder out = new StringBuilder("YES\n");
            for (int i = 0; i < n; i++) out.append(hours[i]).append(i + 1 < n ? " " : "\n");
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
