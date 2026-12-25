import java.io.*;
import java.util.*;

public class Main {
    static int rootOf(int[] par, int x) {
        while (par[x] != x) {
            par[x] = par[par[x]];
            x = par[x];
        }
        return x;
    }

    // f[i] is the fuel of planet i (index 0 unused); lanes are {u, v, d}; missions are {s, p}.
    static long[] finalFuel(int[] f, int[][] lanes, int[][] missions) {
        int n = f.length - 1, size = n + 1, all = 2 * n + 1;
        long INF = 1L << 60;
        int[] par = new int[all], up = new int[all];
        long[] total = new long[all], gate = new long[all];
        for (int i = 0; i < all; i++) {
            par[i] = up[i] = i;
            gate[i] = INF;
        }
        for (int i = 1; i <= n; i++) total[i] = f[i];
        Arrays.sort(lanes, (a, b) -> Integer.compare(a[2], b[2]));
        for (int[] e : lanes) {
            int a = rootOf(par, e[0]), b = rootOf(par, e[1]);
            if (a == b) continue;
            total[size] = total[a] + total[b];  // viz: merge
            for (int c : new int[] {a, b}) {
                par[c] = size;
                up[c] = size;
                gate[c] = e[2];
            }
            size++;
        }
        int[][] jumps = new int[16][size];
        long[][] worst = new long[16][size];
        for (int x = 0; x < size; x++) {
            jumps[0][x] = up[x];
            worst[0][x] = gate[x] < INF ? gate[x] - total[x] : INF;
        }
        for (int k = 1; k < 16; k++)
            for (int x = 0; x < size; x++) {
                int y = jumps[k - 1][x];
                jumps[k][x] = jumps[k - 1][y];
                worst[k][x] = Math.max(worst[k - 1][x], worst[k - 1][y]);
            }
        long[] out = new long[missions.length];
        for (int i = 0; i < missions.length; i++) {
            int x = missions[i][0], p = missions[i][1];
            for (int k = 15; k >= 0; k--)
                if (worst[k][x] <= p) x = jumps[k][x];
            out[i] = p + total[x];  // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] f = new int[n + 1];
        for (int i = 1; i <= n; i++) f[i] = in.nextInt();
        int[][] lanes = new int[m][3], missions = new int[q][2];
        for (int[] e : lanes)
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        for (int[] e : missions)
            for (int j = 0; j < 2; j++) e[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : finalFuel(f, lanes, missions)) sb.append(x).append('\n');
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
