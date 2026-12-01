import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            w[i] = in.nextLong();
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        long total = 0;
        // TODO: choose the order with the least total waiting and add up the total
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n');
        for (int k = 0; k < n; k++) out.append(order[k] + 1).append(k + 1 < n ? ' ' : '\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
