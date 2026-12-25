import java.io.*;
import java.util.*;

public class Main {
    // value[i] and parent[i] belong to plot i (parent[1] is 0). Return the plots that stay, in increasing order.
    static List<Integer> worthPlots(int n, long limit, int[] value, int[] parent) {
        long[] total = new long[n + 1];
        total[1] = value[1];
        boolean[] leads = new boolean[n + 1];
        for (int plot = 2; plot <= n; plot++) {
            total[plot] = total[parent[plot]] + value[plot];
            leads[parent[plot]] = true;
        }
        long[] best = new long[n + 1];
        for (int plot = 1; plot <= n; plot++) best[plot] = leads[plot] ? Long.MIN_VALUE : total[plot];
        for (int plot = n; plot > 1; plot--) {
            best[parent[plot]] = Math.max(best[parent[plot]], best[plot]);  // viz: up
        }
        List<Integer> kept = new ArrayList<>();
        for (int plot = 1; plot <= n; plot++)
            if (best[plot] >= limit) kept.add(plot);
        return kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] value = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        List<Integer> kept = worthPlots(n, limit, value, parent);
        System.out.println(kept.size());
        if (!kept.isEmpty()) {
            StringBuilder out = new StringBuilder();
            for (int plot : kept) out.append(plot).append(' ');
            System.out.println(out.toString().trim());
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
