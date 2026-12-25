import java.io.*;
import java.util.*;

public class Main {
    // can[i] lists the tailors (1..m) for costume i. Return {sum, last hour}.
    static long[] totalWaiting(int n, int m, int[][] can) {
        java.util.List<java.util.List<Integer>> held = new java.util.ArrayList<>();
        for (int t = 0; t <= m; t++) held.add(new java.util.ArrayList<>());
        long total = 0;
        for (int i = 0; i < n; i++) {
            int[] from = new int[m + 1], moved = new int[m + 1], line = new int[m + 1];
            boolean[] seen = new boolean[m + 1];
            int size = 0;
            for (int u : can[i]) {
                seen[u] = true;
                line[size++] = u;
            }
            int best = line[0];
            for (int h = 0; h < size; h++) {
                int t = line[h];
                if (held.get(t).size() < held.get(best).size()) best = t;
                if (held.get(best).isEmpty()) break;
                for (int x : held.get(t))
                    for (int u : can[x])
                        if (!seen[u]) {
                            seen[u] = true;
                            from[u] = t;
                            moved[u] = x;
                            line[size++] = u;
                        }
            }
            int u = best;
            while (from[u] != 0) {
                int t = from[u], x = moved[u];
                held.get(t).remove(Integer.valueOf(x));
                held.get(u).add(x);
                u = t;
            }
            held.get(u).add(i);
            total += held.get(best).size();  // viz: add
        }
        int last = 0;
        for (java.util.List<Integer> h : held) last = Math.max(last, h.size());
        return new long[] {total, last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] can = new int[n][];
        for (int i = 0; i < n; i++) {
            can[i] = new int[in.nextInt()];
            for (int j = 0; j < can[i].length; j++) can[i][j] = in.nextInt();
        }
        long[] answer = totalWaiting(n, m, can);
        System.out.println(answer[0] + " " + answer[1]);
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
