import java.io.*;
import java.util.*;

public class Main {
    // the sum of the quotients, or a large number if x and y share a factor
    static long members(long x, long y) {
        long total = 0;
        while (y > 0) {
            total += x / y;
            long r = x % y;
            x = y;
            y = r;
        }
        return x == 1 ? total : Long.MAX_VALUE;
    }

    // Return the friend pairs of one tree for each K; a tree with e pairs has e + 1 members.
    static List<List<int[]>> friendTrees(long[] ks) {
        List<List<int[]>> trees = new ArrayList<>();
        for (long k : ks) {
            long middle = Math.max(1, (long) (k / 1.618033988749895)), step = 0, y;
            while (true) {
                y = middle + step;
                if (y >= 1 && y <= k && members(k, y) <= 110) break;
                step = step > 0 ? -step : 1 - step;
            }
            List<Boolean> moves = new ArrayList<>();
            long x = k;
            while (x > 1) {
                long rest = x - y;
                moves.add(rest < y);
                if (rest >= y) {
                    x = rest;
                } else {
                    x = y;
                    y = rest;
                }
            }
            List<int[]> edges = new ArrayList<>();
            int root = 1, n = 1;
            for (int i = moves.size() - 1; i >= 0; i--) {
                n++;
                edges.add(new int[] {root, n});  // viz: grow
                if (moves.get(i)) root = n;
            }
            trees.add(edges);
        }
        return trees;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] ks = new long[t];
        for (int i = 0; i < t; i++) ks[i] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (List<int[]> edges : friendTrees(ks)) {
            sb.append(edges.size() + 1).append('\n');
            for (int[] e : edges) sb.append(e[0]).append(' ').append(e[1]).append('\n');
        }
        System.out.print(sb);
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
