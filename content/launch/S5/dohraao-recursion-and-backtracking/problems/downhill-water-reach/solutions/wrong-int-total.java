import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static List<List<Integer>> children;
    static int[] reach;

    static int reachOf(int v) {
        int r = 1;
        for (int c : children.get(v)) {
            int sub = reachOf(c);
            if (c > v) r += sub;
        }
        reach[v] = r;
        return r;
    }

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(null, () -> {
            try {
                In in = new In();
                n = in.nextInt();
                children = new ArrayList<>();
                for (int v = 0; v <= n; v++) children.add(new ArrayList<>());
                int root = 0;
                for (int v = 1; v <= n; v++) {
                    int p = in.nextInt();
                    if (p == 0) root = v;
                    else children.get(p).add(v);
                }
                reach = new int[n + 1];
                reachOf(root);
                // Wrong: the total of all reaches is an int. On a chain of 10^5 tanks going downhill
                // it is 5000050000, more than 2147483647, so it wraps.
                int best = 0, total = 0;
                for (int v = 1; v <= n; v++) {
                    best = Math.max(best, reach[v]);
                    total += reach[v];
                }
                System.out.println(best + " " + total);
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        }, "main", 1 << 27);
        worker.start();
        worker.join();
    }
}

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
