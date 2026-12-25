import java.io.*;
import java.util.*;

public class Main {
    static final int FULL = 0, SHORT = 1, BROKEN = 2;

    static int state(int shortParts, int brokenParts) {
        if (brokenParts > 0 || shortParts > 1) return BROKEN;
        return shortParts == 1 ? FULL : SHORT;
    }

    // parent[i] is the circle joined to circle i with a smaller number, for i = 2..n.
    static int firstCircles(int n, int[] parent) {
        int[] shorts = new int[n + 1], broken = new int[n + 1], down = new int[n + 1];
        for (int v = n; v > 1; v--) {
            down[v] = state(shorts[v], broken[v]);
            if (down[v] == SHORT) shorts[parent[v]]++;
            if (down[v] == BROKEN) broken[parent[v]]++;
        }
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            int up = state(shorts[p] - (down[v] == SHORT ? 1 : 0), broken[p] - (down[v] == BROKEN ? 1 : 0));
            if (up == SHORT) shorts[v]++;
            broken[v] += up == BROKEN ? 1 : 0;  // viz: up
        }
        int total = 0;
        for (int v = 1; v <= n; v++) if (broken[v] == 0) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(firstCircles(n, parent));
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
