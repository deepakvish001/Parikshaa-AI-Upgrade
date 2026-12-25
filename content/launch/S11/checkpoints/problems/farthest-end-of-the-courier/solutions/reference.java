import java.io.*;
import java.util.*;

public class Main {
    static long turn(long[] a, long[] b, long[] c) {
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    }

    static void halfHull(long[][] points, boolean reverse, List<long[]> hull) {
        ArrayList<long[]> chain = new ArrayList<>();
        int c = points.length;
        for (int i = 0; i < c; i++) {
            long[] p = points[reverse ? c - 1 - i : i];
            while (chain.size() > 1 && turn(chain.get(chain.size() - 2), chain.get(chain.size() - 1), p) <= 0)
                chain.remove(chain.size() - 1);
            chain.add(p);
        }
        chain.remove(chain.size() - 1);
        hull.addAll(chain);
    }

    static int later(long[] e) {
        return e[0] < 0 || (e[0] == 0 && e[1] < 0) ? 1 : 0;
    }

    // letters[i] holds the moves {dx, dy} of one letter. Return the largest x*x + y*y over one move from each.
    static long farthestSquare(long[][][] letters) {
        long px = 0, py = 0;
        ArrayList<long[]> edges = new ArrayList<>();
        for (long[][] points : letters) {
            Arrays.sort(points, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
            px += points[0][0];
            py += points[0][1];
            long[] first = points[0], last = points[points.length - 1];
            if (first[0] == last[0] && first[1] == last[1]) continue;
            ArrayList<long[]> hull = new ArrayList<>();
            halfHull(points, false, hull);
            halfHull(points, true, hull);
            for (int i = 0; i < hull.size(); i++) {
                long[] here = hull.get(i), next = hull.get((i + 1) % hull.size());
                edges.add(new long[] {next[0] - here[0], next[1] - here[1]});
            }
        }
        edges.sort((a, b) -> later(a) != later(b) ? later(a) - later(b) : Long.compare(a[1] * b[0], a[0] * b[1]));
        long best = px * px + py * py;
        for (long[] e : edges) {
            px += e[0];
            py += e[1];
            best = Math.max(best, px * px + py * py);  // viz: walk
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int g = in.nextInt();
        long[][][] letters = new long[g][][];
        for (int i = 0; i < g; i++) {
            int c = in.nextInt();
            letters[i] = new long[c][2];
            for (long[] move : letters[i]) {
                move[0] = in.nextInt();
                move[1] = in.nextInt();
            }
        }
        System.out.println(farthestSquare(letters));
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
