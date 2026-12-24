import java.io.*;
import java.util.*;

public class Main {
    // Return the can numbers of the first set in dictionary order that totals t, or an empty array.
    static int[] pickCans(int n, int t, int[] v) {
        boolean[][] can = new boolean[n + 1][t + 1];
        can[n][0] = true;
        for (int i = n - 1; i >= 0; i--) {
            for (int s = 0; s <= t; s++) can[i][s] = can[i + 1][s] || (s >= v[i] && can[i + 1][s - v[i]]);
        }
        if (!can[0][t]) return new int[0];
        int[] chosen = new int[n];
        int k = 0, left = t;
        for (int i = 0; i < n; i++) {
            if (v[i] <= left && can[i + 1][left - v[i]]) {  // viz: look
                chosen[k++] = i + 1;
                left -= v[i];  // viz: take
            }
        }
        return java.util.Arrays.copyOf(chosen, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[] chosen = pickCans(n, t, v);
        if (chosen.length == 0) {
            System.out.println(-1);
        } else {
            System.out.println(chosen.length);
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < chosen.length; i++) out.append(i > 0 ? " " : "").append(chosen[i]);
            System.out.println(out);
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
