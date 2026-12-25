import java.io.*;
import java.util.*;

public class Main {
    // Return for each group {marks, total replacements}.
    static long[][] meetDials(int[][] groups) {
        int top = 1;
        for (int[] g : groups) for (int v : g) top = Math.max(top, v);
        int[] phi = new int[top + 1];
        int[] depth = new int[top + 1];
        for (int i = 0; i <= top; i++) phi[i] = i;
        for (int p = 2; p <= top; p++) {
            if (phi[p] == p)
                for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
        }
        for (int x = 2; x <= top; x++) depth[x] = depth[phi[x]] + 1;
        long[][] out = new long[groups.length][];
        for (int i = 0; i < groups.length; i++) {
            int x = groups[i][0];
            long total = 0;
            for (int v : groups[i]) {
                int y = v;
                total += depth[y];
                while (x != y) {
                    if (x > y) x = phi[x];  // viz: left
                    else y = phi[y];  // viz: right
                }
            }
            out[i] = new long[] {x, total - (long) groups[i].length * depth[x]};  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] groups = new int[t][];
        for (int i = 0; i < t; i++) {
            groups[i] = new int[in.nextInt()];
            for (int j = 0; j < groups[i].length; j++) groups[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long[] a : meetDials(groups)) sb.append(a[0]).append(' ').append(a[1]).append('\n');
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
