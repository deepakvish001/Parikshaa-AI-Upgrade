import java.io.*;
import java.util.*;

public class Main {
    static int[] up;      // the next plot on the way to the root, 0 for a root
    static long[] price;  // the price of the pipe to it, -1 for steel

    static void makeRoot(int v) {
        int before = 0;
        long cost = 0;
        while (v != 0) {
            int after = up[v];
            long old = price[v];
            up[v] = before;
            price[v] = cost;
            before = v;
            cost = old;
            v = after;
        }
    }

    static int top(int[] group, int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    // The pipes of one kind that Kruskal's rule keeps, cheap to dear.
    static List<int[]> useful(int n, int[][] pipes, int kind) {
        List<int[]> all = new ArrayList<>(), kept = new ArrayList<>();
        for (int[] p : pipes) if (p[3] == kind) all.add(p);
        all.sort((x, y) -> Integer.compare(x[2], y[2]));
        int[] group = new int[n + 1];
        for (int v = 0; v <= n; v++) group[v] = v;
        for (int[] p : all) {
            int a = top(group, p[0]), b = top(group, p[1]);
            if (a == b) continue;
            group[a] = b;
            kept.add(p);
        }
        return kept;
    }

    // pipes[i] is {u, v, c, s}, plots are 1-based, s = 1 is steel. Return the n answers.
    static long[] leastCosts(int n, int[][] pipes) {
        final long MISSING = 1000000000000L;  // the price of a plastic pipe that does not exist
        up = new int[n + 1];
        price = new long[n + 1];
        List<int[]> plastic = useful(n, pipes, 0);
        long total = MISSING * (n - 1 - plastic.size());
        for (int[] p : plastic) {
            makeRoot(p[0]);
            up[p[0]] = p[1];
            price[p[0]] = p[2];
            total += p[2];
        }
        List<Long> changes = new ArrayList<>();
        for (int[] p : useful(n, pipes, 1)) {
            int u = p[0], v = p[1];
            makeRoot(u);
            int x = v, worst = v;
            while (up[x] != 0) {
                if (price[x] > price[worst]) worst = x;
                x = up[x];
            }
            long saved = MISSING;
            if (x == u) {
                saved = price[worst];
                up[worst] = 0;
                price[worst] = 0;
            }
            makeRoot(v);
            up[v] = u;
            price[v] = -1;
            changes.add(p[2] - saved);  // viz: steel
        }
        Collections.sort(changes);
        long[] answers = new long[n];
        Arrays.fill(answers, -1);
        for (int k = 0; k <= changes.size(); k++) {
            if (k > 0) total += changes.get(k - 1);
            if (total < MISSING / 2) answers[k] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] pipes = new int[m][4];
        for (int[] p : pipes) for (int j = 0; j < 4; j++) p[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : leastCosts(n, pipes)) out.append(x).append(' ');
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
