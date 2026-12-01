import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // cnt[x] = how many times card x is in the current window; a key with count 0 is removed,
        // so cnt.size() is the number of different cards. HashMap mixes the hash bits and turns
        // a long chain into a tree, so planned collisions do not hurt it like unordered_map.
        HashMap<Long, Integer> cnt = new HashMap<>(2 * w + 2);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= w) {
                long y = a[i - w];   // the entry that just left the window
                int c = cnt.get(y);
                if (c == 1) {
                    cnt.remove(y);  // viz: drop
                } else {
                    cnt.put(y, c - 1);
                }
            }
            if (i >= w - 1) {
                out.append(cnt.size()).append('\n');  // viz: window
            }
        }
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
