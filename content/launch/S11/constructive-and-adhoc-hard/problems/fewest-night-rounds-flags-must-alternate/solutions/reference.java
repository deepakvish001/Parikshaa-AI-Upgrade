import java.io.*;
import java.util.*;

public class Main {
    static int[] up;
    static boolean[] open;

    static int root(int x) {
        while (up[x] != x) x = up[x] = up[up[x]];
        return x;
    }

    static void join(int a, int b) {
        up[a] = b;
        open[b] |= open[a];
    }

    // Bridge e joins u[e] and v[e] with colour c[e]. Return one array per round: start, then bridge numbers from 1.
    static List<int[]> nightRounds(int n, int[] u, int[] v, char[] c) {
        int m = u.length;
        int[] end = new int[2 * m];
        List<List<Integer>> red = new ArrayList<>(), white = new ArrayList<>();
        for (int x = 0; x <= n; x++) {
            red.add(new ArrayList<>());
            white.add(new ArrayList<>());
        }
        up = new int[m];
        open = new boolean[m];
        for (int e = 0; e < m; e++) {
            List<List<Integer>> side = c[e] == 'R' ? red : white;
            side.get(u[e]).add(2 * e);
            side.get(v[e]).add(2 * e + 1);
            end[2 * e] = u[e];
            end[2 * e + 1] = v[e];
            up[e] = e;
        }
        List<int[][]> spots = new ArrayList<>();
        for (int x = 1; x <= n; x++) {
            List<Integer> r = red.get(x), w = white.get(x);
            int[][] rows = new int[Math.max(r.size(), w.size())][];
            for (int i = 0; i < rows.length; i++) {
                int a = i < r.size() ? r.get(i) : -1;
                int b = i < w.size() ? w.get(i) : -1;
                rows[i] = new int[] {a, b};
                if (a >= 0 && b >= 0 && root(a >> 1) != root(b >> 1)) join(root(a >> 1), root(b >> 1));
            }
            spots.add(rows);
        }
        for (int[][] rows : spots)
            for (int[] row : rows)
                if (row[0] < 0 || row[1] < 0) open[root(Math.max(row[0], row[1]) >> 1)] = true;
        int[] mate = new int[2 * m];
        Arrays.fill(mate, -1);
        for (int[][] rows : spots) {
            for (int i = 1; i < rows.length; i++) {
                int a = root(Math.max(rows[0][0], rows[0][1]) >> 1);
                int b = root(Math.max(rows[i][0], rows[i][1]) >> 1);
                if (a != b && !(open[a] && open[b])) {
                    int keep = rows[0][1];
                    rows[0][1] = rows[i][1];
                    rows[i][1] = keep;
                    join(a, b);
                }
            }
            for (int[] row : rows)
                if (row[0] >= 0 && row[1] >= 0) {
                    mate[row[0]] = row[1];
                    mate[row[1]] = row[0];
                }
        }
        boolean[] done = new boolean[m];
        List<int[]> rounds = new ArrayList<>();
        List<Integer> order = new ArrayList<>();
        for (int h = 0; h < 2 * m; h++)
            if (mate[h] < 0) order.add(h);
        for (int h = 0; h < 2 * m; h += 2) order.add(h);
        for (int h : order) {
            if (done[h >> 1]) continue;
            List<Integer> path = new ArrayList<>();
            path.add(end[h]);
            while (h >= 0 && !done[h >> 1]) {
                done[h >> 1] = true;
                path.add((h >> 1) + 1);  // viz: walk
                h = mate[h ^ 1];
            }
            rounds.add(path.stream().mapToInt(Integer::intValue).toArray());
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        char[] c = new char[m];
        for (int e = 0; e < m; e++) {
            u[e] = in.nextInt();
            v[e] = in.nextInt();
            c[e] = in.next().charAt(0);
        }
        List<int[]> rounds = nightRounds(n, u, v, c);
        StringBuilder out = new StringBuilder().append(rounds.size()).append('\n');
        for (int[] r : rounds) {
            out.append(r[0]).append(' ').append(r.length - 1);
            for (int i = 1; i < r.length; i++) out.append(' ').append(r[i]);
            out.append('\n');
        }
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
