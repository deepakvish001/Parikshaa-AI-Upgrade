import java.io.*;
import java.util.*;

public class Main {

    // Each step is {1, l, r, x}, {2, l, r, v} or {3, l, r}. Return the answers in order.
    static List<Integer> speedBoards(int n, long[] limit, long[][] steps) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), g = in.nextInt(), q = in.nextInt(), n = k * g;
        long[] limit = new long[n];
        for (int i = 0; i < n; i++) limit[i] = i % g == 0 ? in.nextLong() : limit[i - 1];
        long[][] steps = new long[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            steps[i] = new long[kind == 3 ? 3 : 4];
            steps[i][0] = kind;
            for (int j = 1; j < steps[i].length; j++) steps[i][j] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (int a : speedBoards(n, limit, steps)) sb.append(a).append('\n');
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
