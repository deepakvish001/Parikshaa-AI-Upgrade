import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // licence number -> how many times it is in the window; only counts >= 1 are kept
        HashMap<Integer, Integer> cnt = new HashMap<>(2 * k + 16);
        int good = 0;
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) {
                // The window is now i - k + 1 .. i, so a[i - k] goes out.
                int y = a[i - k];
                int c = cnt.get(y) - 1;
                if (c == 0) {
                    cnt.remove(y);  // viz: erase
                } else {
                    cnt.put(y, c);
                }
            }
            if (i >= k - 1) {
                boolean ok = cnt.size() == k;  // viz: check
                if (ok) {
                    good++;  // viz: good
                }
            }
        }
        System.out.println(good);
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
