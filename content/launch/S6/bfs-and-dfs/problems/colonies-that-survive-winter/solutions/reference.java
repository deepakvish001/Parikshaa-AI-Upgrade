import java.io.*;
import java.util.*;

public class Main {
    // g[i-1] is the grain of nest i. Return {surviving colonies, nests in them}.
    static int[] winterSurvivors(int n, long[] g, int[] u, int[] v, long need) {
        List<List<Integer>> trail = new ArrayList<>();
        for (int i = 0; i <= n; i++) trail.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            trail.get(u[i]).add(v[i]);
            trail.get(v[i]).add(u[i]);
        }
        boolean[] seen = new boolean[n + 1];
        int[] todo = new int[n + 1];
        int alive = 0, nests = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            int top = 0;
            todo[top++] = start;
            long grain = 0;
            int size = 0;
            while (top > 0) {
                int x = todo[--top];
                grain += g[x - 1];  // viz: add
                size++;
                for (int y : trail.get(x))
                    if (!seen[y]) {
                        seen[y] = true;
                        todo[top++] = y;
                    }
            }
            if (grain >= need * size) {
                alive++;
                nests += size;
            }
        }
        return new int[] {alive, nests};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long need = in.nextLong();
        long[] g = new long[n];
        for (int i = 0; i < n; i++) g[i] = in.nextLong();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = winterSurvivors(n, g, u, v, need);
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
