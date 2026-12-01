import java.io.*;
import java.util.*;

public class Main {
    // The start is person 1. Make at most k - 1 moves, but stop as soon as cur is 0 (null):
    // following an arrow out of 0 would mean reading a person who does not exist.
    static int kthValue(int start, int k, int[] val, int[] nxt) {
        int cur = start;
        int steps = 0;
        while (steps < k - 1 && cur != 0) {
            cur = nxt[cur];  // viz: move
            steps++;
        }
        int ans = (cur == 0) ? -1 : val[cur];  // viz: answer
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        // Index 0 is the null student; real students are 1..n.
        int[] val = new int[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int s = in.nextInt();
            int k = in.nextInt();
            int ans = kthValue(s, k, val, nxt);
            out.append(ans == -1 ? "none" : String.valueOf(ans)).append('\n');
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
