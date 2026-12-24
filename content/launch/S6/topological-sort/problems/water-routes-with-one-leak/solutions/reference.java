import java.io.*;
import java.util.*;

public class Main {
    // canals[i] is {u, v, w}. Return the number of routes modulo 1000000007.
    static int countRoutes(int n, int[][] canals) {
        final int mod = 1000000007;
        List<List<int[]>> out = new ArrayList<>();
        for (int i = 0; i <= n; i++) out.add(new ArrayList<>());
        int[] waiting = new int[n + 1], order = new int[n];
        for (int[] c : canals) {
            out.get(c[0]).add(c);
            waiting[c[1]]++;
        }
        int count = 0;
        for (int g = 1; g <= n; g++)
            if (waiting[g] == 0) order[count++] = g;
        int[] clean = new int[n + 1], leaky = new int[n + 1];
        clean[1] = 1;
        for (int i = 0; i < count; i++) {
            int g = order[i];
            for (int[] c : out.get(g)) {
                int v = c[1];
                if (c[2] == 1) {
                    leaky[v] = (leaky[v] + clean[g]) % mod;
                } else {
                    clean[v] = (clean[v] + clean[g]) % mod;
                    leaky[v] = (leaky[v] + leaky[g]) % mod;
                }
                if (--waiting[v] == 0) order[count++] = v;  // viz: pass
            }
        }
        return (clean[n] + leaky[n]) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] canals = new int[m][3];
        for (int[] c : canals)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        System.out.println(countRoutes(n, canals));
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
