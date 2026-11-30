import java.io.*;
import java.util.*;

public class Main {
    // Bug: the "1 song dropped" total starts at 0, as if the first song could be dropped from a
    // block that holds only that song. That is an empty block, so on a concert where every song
    // is negative it prints 0 instead of the best single song.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long keep = a[0], drop = 0;
        long best = Math.max(keep, drop);
        for (int i = 1; i < n; i++) {
            drop = Math.max(drop + a[i], keep);
            keep = Math.max(a[i], keep + a[i]);
            best = Math.max(best, Math.max(keep, drop));
        }
        System.out.println(best);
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
