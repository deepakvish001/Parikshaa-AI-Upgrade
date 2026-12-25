import java.io.*;
import java.util.*;

public class Main {

    // Each order is {1, l, r, x}, {2, p, c} or {3, l, r, d}. Return the answers in order.
    static List<Integer> commonTicks(int n, int[] cycle, int[][] orders) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] cycle = new int[n];
        for (int i = 0; i < n; i++) cycle[i] = i < k ? in.nextInt() : cycle[i - k];
        int[][] orders = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            orders[i] = new int[kind == 2 ? 3 : 4];
            orders[i][0] = kind;
            for (int j = 1; j < orders[i].length; j++) orders[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int a : commonTicks(n, cycle, orders)) sb.append(a).append('\n');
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
