import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the habit of student i (index 0 is unused). Return {second, student}, or {-1, -1} for never.
    static int[][] firstMeeting(int[] nxt, int[][] questions) {
        int[][] up = new int[17][];
        up[0] = nxt;
        for (int j = 1; j < 17; j++) {
            up[j] = new int[nxt.length];
            for (int v = 0; v < nxt.length; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        }
        int[][] result = new int[questions.length][];
        for (int i = 0; i < questions.length; i++) {
            int a = questions[i][0], b = questions[i][1];
            int x = a, y = b, second = 0;
            int[] meet = {-1, -1};
            if (a == b) {
                meet = new int[] {0, a};
            } else {
                for (int j = 16; j >= 0; j--) {
                    if (up[j][x] != up[j][y]) {
                        x = up[j][x];
                        y = up[j][y];
                        second += 1 << j;
                    }
                }
                if (nxt[x] == nxt[y]) meet = new int[] {second + 1, nxt[x]};
            }
            result[i] = meet;  // viz: ask
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[][] questions = new int[q][];
        for (int i = 0; i < q; i++) questions[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int[] meet : firstMeeting(nxt, questions)) {
            if (meet[0] < 0) out.append(-1);
            else out.append(meet[0]).append(' ').append(meet[1]);
            out.append('\n');
        }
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
