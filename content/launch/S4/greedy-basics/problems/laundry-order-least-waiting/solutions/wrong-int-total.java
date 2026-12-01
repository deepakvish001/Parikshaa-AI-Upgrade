import java.io.*;
import java.util.*;

// The right order, but the finish time and the total are kept in int. Totals reach about 2.4 * 10^17
// in the tests, far past 2^31 - 1, and wrap around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> {
            int x = t[a] * w[b], y = t[b] * w[a];
            if (x != y) return Integer.compare(x, y);
            return Integer.compare(a, b);
        });
        int time = 0, total = 0;
        for (int k = 0; k < n; k++) {
            time += t[order[k]];
            total += w[order[k]] * time;
        }
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n');
        for (int k = 0; k < n; k++) out.append(order[k] + 1).append(k + 1 < n ? ' ' : '\n');
        System.out.print(out);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
