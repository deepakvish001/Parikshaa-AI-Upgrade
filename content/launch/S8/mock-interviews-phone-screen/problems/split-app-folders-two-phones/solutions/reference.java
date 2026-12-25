import java.io.*;
import java.util.*;

public class Main {
    // parent[v] for v = 2..n, size[v] for v = 1..n. Return {folder, difference}.
    static long[] bestFolder(int n, int[] parent, int[] size) {
        long[] under = new long[n + 1];
        for (int v = 1; v <= n; v++) under[v] = size[v];
        for (int v = n; v >= 2; v--) {
            under[parent[v]] += under[v];  // viz: add
        }
        long total = under[1];
        int folder = 2;
        long difference = Math.abs(total - 2 * under[2]);
        for (int v = 3; v <= n; v++) {
            long gap = Math.abs(total - 2 * under[v]);
            if (gap < difference) {
                difference = gap;
                folder = v;
            }
        }
        return new long[] {folder, difference};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= n; v++) size[v] = in.nextInt();
        long[] answer = bestFolder(n, parent, size);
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
