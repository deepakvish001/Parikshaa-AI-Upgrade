import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) { int t = x % y; x = y; y = t; }
        return x;
    }

    static int[] bestScoop(int[] a) {
        int n = a.length;
        int[] suffix = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) suffix[i] = common(suffix[i + 1], a[i]);
        int left = 0, bestG = 0, bestCost = 0;
        for (int i = 0; i < n; i++) {
            int g = common(left, suffix[i + 1]);
            int down = a[i] - a[i] % g;
            int cost = 1000000000;
            if (down >= 1) cost = a[i] - down;
            if ((long) down + g <= 1000000000L) cost = Math.min(cost, down + g - a[i]);
            if (g > bestG || (g == bestG && cost < bestCost)) { // viz: pot
                bestG = g;
                bestCost = cost;
            }
            left = common(left, a[i]);
        }
        return new int[] {bestG, bestCost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] r = bestScoop(a);
        System.out.println(r[0] + " " + r[1]);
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
