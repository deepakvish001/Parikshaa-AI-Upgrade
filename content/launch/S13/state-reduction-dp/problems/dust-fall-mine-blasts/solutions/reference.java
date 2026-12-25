import java.io.*;
import java.util.*;

public class Main {
    // up, coal and dust are indexed 1..n (up[1] = 0). Return the largest total coal.
    static long bestBlasts(int n, int[] up, int[] coal, int[] dust) {
        int[] len = new int[n + 1], deep = new int[n + 1], pos = new int[n + 1];
        int[] first = new int[n + 1], after = new int[n + 1];
        Arrays.fill(len, 1);
        Arrays.fill(pos, -1);
        for (int v = n; v >= 2; v--) {
            int p = up[v];
            after[v] = first[p];
            first[p] = v;
            if (len[v] + 1 > len[p]) {
                len[p] = len[v] + 1;
                deep[p] = v;
            }
        }
        // the list of v is best[pos[v] .. pos[v] + len[v] - 1]; its deepest child uses the same cells from pos[v] + 1
        int used = 0;
        for (int v = 1; v <= n; v++) {
            if (pos[v] < 0) {
                pos[v] = used;
                used += len[v];
            }
            if (deep[v] != 0) pos[deep[v]] = pos[v] + 1;
        }
        long[] best = new long[used + 1];
        for (int v = n; v >= 1; v--) {
            int at = pos[v];
            for (int c = first[v]; c != 0; c = after[c]) {
                if (c == deep[v]) continue;
                for (int d = 0; d < len[c]; d++) best[at + 1 + d] += best[pos[c] + d];
            }
            long skip = len[v] > 1 ? best[at + 1] : 0;
            long far = dust[v] + 1 < len[v] ? best[at + 1 + dust[v]] : 0;
            best[at] = Math.max(coal[v] + far, skip);  // viz: add
        }
        return best[pos[1]];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] up = new int[n + 1], coal = new int[n + 1], dust = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        for (int i = 1; i <= n; i++) coal[i] = in.nextInt();
        for (int i = 1; i <= n; i++) dust[i] = in.nextInt();
        System.out.println(bestBlasts(n, up, coal, dust));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
