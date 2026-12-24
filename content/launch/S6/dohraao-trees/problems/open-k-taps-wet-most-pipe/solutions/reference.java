import java.io.*;
import java.util.*;

public class Main {
    static long longestWet(int n, int k, int[] parent, int[] len) {
        long[] best = new long[n + 1];
        long[] chains = new long[n];
        int size = 0;
        for (int i = n; i > 1; i--) {
            int p = parent[i];
            long reach = best[i] + len[i];
            if (reach > best[p]) {  // viz: join
                long old = best[p];
                best[p] = reach;
                reach = old;
            }
            if (reach > 0) chains[size++] = reach;
        }
        chains[size++] = best[1];
        Arrays.sort(chains, 0, size);
        long total = 0;
        for (int i = 0; i < k && i < size; i++) total += chains[size - 1 - i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] parent = new int[n + 1];
        int[] len = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) len[i] = in.nextInt();
        System.out.println(longestWet(n, k, parent, len));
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
