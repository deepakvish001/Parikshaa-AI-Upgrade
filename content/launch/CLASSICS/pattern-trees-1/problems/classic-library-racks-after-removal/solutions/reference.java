import java.io.*;
import java.util.*;

public class Main {
    // left[u], right[u] are the racks under u (0 = none). Return the tops in order.
    static int[] chartTops(int n, int[] left, int[] right, int[] gone) {
        boolean[] removed = new boolean[n + 1];
        boolean[] loose = new boolean[n + 1];
        for (int rack : gone) removed[rack] = true;
        int[] tops = new int[n];
        int count = 0;
        int[] stack = new int[n];
        int size = 0;
        stack[size++] = 1;
        loose[1] = true;
        while (size > 0) {
            int u = stack[--size];
            if (loose[u] && !removed[u]) tops[count++] = u;  // viz: rack
            for (int v : new int[] {right[u], left[u]}) {
                if (v != 0) {
                    loose[v] = removed[u];
                    stack[size++] = v;
                }
            }
        }
        return java.util.Arrays.copyOf(tops, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int k = in.nextInt();
        int[] gone = new int[k];
        for (int i = 0; i < k; i++) gone[i] = in.nextInt();
        int[] tops = chartTops(n, left, right, gone);
        StringBuilder out = new StringBuilder();
        out.append(tops.length).append('\n');
        for (int i = 0; i < tops.length; i++) out.append(i > 0 ? " " : "").append(tops[i]);
        if (tops.length > 0) out.append('\n');
        System.out.print(out);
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
