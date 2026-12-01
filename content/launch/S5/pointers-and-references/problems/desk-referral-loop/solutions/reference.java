import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form.
    static int firstRepeat(int[] nxt, int s) {
        int n = nxt.length - 1;
        boolean[] seen = new boolean[n + 1];  // a fresh array for every visit
        int cur = s;
        while (cur != 0) {
            if (seen[cur]) {
                return cur;  // viz: repeat
            }
            seen[cur] = true;  // viz: visit
            cur = nxt[cur];
        }
        return -1;  // viz: stamp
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
