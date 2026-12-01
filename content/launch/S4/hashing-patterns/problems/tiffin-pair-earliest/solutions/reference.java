import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] w = new long[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        // first[v] = the first (smallest) 1-based position where weight v was seen.
        HashMap<Long, Integer> first = new HashMap<>(2 * n + 1);
        for (int j = 1; j <= n; j++) {
            long x = w[j];
            long need = t - x;  // viz: look
            // Look before storing x, so a tiffin never pairs with itself.
            Integer i = first.get(need);
            if (i != null) {
                System.out.println(i + " " + j);  // viz: found
                return;
            }
            // putIfAbsent keeps the first position: a later copy never replaces it.
            first.putIfAbsent(x, j);  // viz: store
        }
        System.out.println(-1);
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
