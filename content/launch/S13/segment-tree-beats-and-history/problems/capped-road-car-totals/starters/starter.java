import java.io.*;
import java.util.*;

public class Main {

    // Each event is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r}. Return the answers in order.
    static List<Long> carTotals(int n, int[] flow, int[][] events) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), g = in.nextInt(), q = in.nextInt(), n = k * g;
        int[] flow = new int[n];
        for (int i = 0; i < n; i++) flow[i] = i % g == 0 ? in.nextInt() : flow[i - 1];
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            events[i] = new int[kind == 3 ? 4 : 5];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long a : carTotals(n, flow, events)) sb.append(a).append('\n');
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
