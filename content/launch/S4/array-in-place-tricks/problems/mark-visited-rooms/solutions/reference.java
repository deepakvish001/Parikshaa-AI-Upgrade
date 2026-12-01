import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // a[r] is the note in room r (1-based; a[0] is unused). Every note is in 1..n, so it is
        // positive, and its sign is free to use as the "visited" mark.
        int[] a = new int[n + 1];
        for (int r = 1; r <= n; r++) a[r] = in.nextInt();
        int r = 1;
        int count = 0;
        while (a[r] > 0) {  // a positive note: room r is new
            int cur = r;
            a[cur] = -a[cur];  // mark room cur as visited
            count++;
            r = Math.abs(a[cur]);  // viz: walk
            // the note is negative now, so read it with Math.abs
        }
        int found = r;  // viz: stop
        System.out.println(count + " " + found);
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
