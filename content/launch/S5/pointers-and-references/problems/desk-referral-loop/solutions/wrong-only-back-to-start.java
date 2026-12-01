import java.io.*;
import java.util.*;

public class Main {
    // BUG: assumes a loop must come back to the start desk, so it only watches for s.
    // A visit that walks a tail first and then loops among other desks is reported as -1.
    static int firstRepeat(int[] nxt, int s) {
        int n = nxt.length - 1;
        int cur = nxt[s];
        for (int step = 0; step < n && cur != 0; step++) {
            if (cur == s) return s;
            cur = nxt[cur];
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), s = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(firstRepeat(nxt, s)).append('\n');
        }
        System.out.print(out);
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
