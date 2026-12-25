import java.io.*;
import java.util.*;

public class Main {
    // nxt[0] is not used; offices are 1..n. s[i], t[i] is question i.
    static int[] firstMeeting(int[] nxt, int[] s, int[] t) {
        int[][] up = new int[16][];
        up[0] = nxt;
        for (int j = 1; j < 16; j++) {
            up[j] = new int[nxt.length];
            for (int x = 0; x < nxt.length; x++) up[j][x] = up[j - 1][up[j - 1][x]];
        }
        int[] answers = new int[s.length];
        for (int i = 0; i < s.length; i++) {
            int a = s[i], b = t[i];
            if (a == b) continue;
            int day = 0;
            for (int j = 15; j >= 0; j--)
                if (up[j][a] != up[j][b]) {
                    a = up[j][a];
                    b = up[j][b];
                    day += 1 << j;  // viz: jump
                }
            answers[i] = nxt[a] == nxt[b] ? day + 1 : -1;  // viz: last
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[] s = new int[q], t = new int[q];
        for (int i = 0; i < q; i++) {
            s[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int day : firstMeeting(nxt, s, t)) out.append(day).append('\n');
        System.out.print(out);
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
