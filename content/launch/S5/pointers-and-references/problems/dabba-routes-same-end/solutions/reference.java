import java.io.*;
import java.util.*;

public class Main {
    // Walk to the last station of the route: the one whose arrow is 0 (null).
    // Here we want to stop ON the last node, so the test is nxt[cur] != 0. start is never 0.
    static int lastNode(int start, int[] nxt) {
        int cur = start;
        while (nxt[cur] != 0) cur = nxt[cur];
        int tail = cur;  // viz: tail
        return tail;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int x = in.nextInt();
            int y = in.nextInt();
            // val[i] is the area code of station i; equal codes do NOT mean the same station.
            int[] val = new int[n + 1];
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int tx = lastNode(x, nxt);
            int ty = lastNode(y, nxt);
            // Same node? Compare the station numbers (like == on references), never val[tx] and val[ty].
            String ans = (tx == ty) ? "YES" : "NO";  // viz: compare
            out.append(ans).append('\n');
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
