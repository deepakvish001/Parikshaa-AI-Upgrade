import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        // left.get(x) = how many of Riya's stickers with id x are still unused.
        HashMap<Long, Integer> left = new HashMap<>(2 * n + 1);
        for (long x : a) left.merge(x, 1, Integer::sum);
        int pages = 0;
        for (int j = 0; j < m; j++) {
            long y = b[j];
            int c = left.getOrDefault(y, 0);
            if (c == 0) {
                // Riya has no unused copy of this id left: this sticker of Kabir's stays alone.
                continue;  // viz: miss
            }
            // Use 1 of Riya's copies for this page, so it cannot be used again.
            left.put(y, c - 1);
            pages++;  // viz: match
        }
        System.out.println(pages);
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
