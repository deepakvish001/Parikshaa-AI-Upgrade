import java.io.*;
import java.util.*;

public class Main {
    // vats are masks below 2^k. Return the number of safe orders.
    static int safeOrders(int k, int[] vats) {
        int size = 1 << k;
        int[] once = new int[size], twice = new int[size];
        for (int v : vats) {
            twice[v] |= once[v];
            once[v] |= v;
        }
        for (int j = 0; j < k; j++)
            for (int s = 0; s < size; s++) {
                if ((s >> j & 1) == 0) continue;
                int t = s ^ (1 << j);
                twice[s] |= twice[t] | (once[s] & once[t]);  // viz: merge
                once[s] |= once[t];
            }
        int total = 0;
        for (int order = 1; order < size; order++)
            if (twice[order] == order) total++;  // viz: safe
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), n = in.nextInt();
        int[] vats = new int[n];
        for (int i = 0; i < n; i++) vats[i] = in.nextInt();
        System.out.println(safeOrders(k, vats));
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
