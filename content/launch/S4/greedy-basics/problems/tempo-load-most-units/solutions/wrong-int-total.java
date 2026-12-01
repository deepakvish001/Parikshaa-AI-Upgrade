import java.io.*;
import java.util.*;

// Mistake: the right greedy, but the total and the product take * u are kept in an int.
// A full tempo can carry far more than 2^31 - 1 kilos, so the total wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int cap = in.nextInt();
        int[][] kinds = new int[m][];
        for (int i = 0; i < m; i++) {
            int c = in.nextInt(), u = in.nextInt();
            kinds[i] = new int[] {u, c};
        }
        Arrays.sort(kinds, (x, y) -> Integer.compare(y[0], x[0]));
        int left = cap, total = 0;
        for (int[] kd : kinds) {
            int take = Math.min(kd[1], left);
            total += take * kd[0];
            left -= take;
        }
        System.out.println(total);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
