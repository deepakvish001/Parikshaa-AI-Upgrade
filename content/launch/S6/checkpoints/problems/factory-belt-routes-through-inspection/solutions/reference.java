import java.io.*;
import java.util.*;

public class Main {
    // belts[i] = {a, b}; check.charAt(0) is about station 1.
    static long inspectedRoutes(int n, int[][] belts, String check) {
        final long MOD = 1000000007L;
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        int[] waiting = new int[n + 1], order = new int[n + 1];
        for (int[] b : belts) {
            graph.get(b[0]).add(b[1]);
            waiting[b[1]]++;
        }
        long[] raw = new long[n + 1], safe = new long[n + 1];
        raw[1] = 1;
        int len = 0;
        for (int v = 1; v <= n; v++)
            if (waiting[v] == 0) order[len++] = v;
        for (int h = 0; h < len; h++) {
            int u = order[h];
            if (check.charAt(u - 1) == '1') {
                safe[u] = (safe[u] + raw[u]) % MOD;  // viz: station
                raw[u] = 0;
            }
            for (int v : graph.get(u)) {
                raw[v] = (raw[v] + raw[u]) % MOD;
                safe[v] = (safe[v] + safe[u]) % MOD;
                if (--waiting[v] == 0) order[len++] = v;
            }
        }
        return safe[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String check = in.next();
        int[][] belts = new int[m][2];
        for (int[] b : belts) {
            b[0] = in.nextInt();
            b[1] = in.nextInt();
        }
        System.out.println(inspectedRoutes(n, belts, check));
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
