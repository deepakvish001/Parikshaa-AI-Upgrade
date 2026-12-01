import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // song id -> how many times it plays inside the window; a key is removed when it hits 0
        HashMap<Integer, Integer> cnt = new HashMap<>();
        long good = 0;
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);            // song i comes in
            if (i >= k) {
                int y = a[i - k];                        // song i - k goes out
                int c = cnt.get(y) - 1;
                if (c == 0) {
                    cnt.remove(y);   // viz: erase
                } else {
                    cnt.put(y, c);
                }
            }
            if (i >= k - 1) {
                if (cnt.size() == d) good++;
                int s = i - k + 1;   // viz: window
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
