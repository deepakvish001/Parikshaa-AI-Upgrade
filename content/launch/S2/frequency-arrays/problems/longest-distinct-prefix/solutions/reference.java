import java.io.*;
import java.util.*;

public class Main {
    // One box per song code from 0 to the largest code: top + 1 boxes. seen[x] = 1 once x was played.
    static int longestDistinctPrefix(int[] a) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] seen = new int[top + 1];
        for (int i = 0; i < a.length; i++) {
            int x = a[i];
            if (seen[x] == 1) {
                // a[i] was played before, so songs 0 .. i - 1 are the longest prefix: i songs.
                return i;  // viz: stop
            }
            seen[x] = 1;  // viz: mark
        }
        return a.length;  // no song repeats: the whole list
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(longestDistinctPrefix(a));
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
