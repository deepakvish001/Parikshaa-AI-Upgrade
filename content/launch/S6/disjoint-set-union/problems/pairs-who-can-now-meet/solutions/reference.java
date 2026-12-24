import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // notices[i] is {a, b}. Return the number of pairs after each notice.
    static long[] pairCounts(int n, int[][] notices) {
        int[] parent = new int[n + 1];
        long[] size = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        long pairs = 0;
        long[] answers = new long[notices.length];
        for (int i = 0; i < notices.length; i++) {
            int ra = root(parent, notices[i][0]), rb = root(parent, notices[i][1]);
            if (ra != rb) {
                if (size[ra] < size[rb]) {
                    int hold = ra;
                    ra = rb;
                    rb = hold;
                }
                pairs += size[ra] * size[rb];
                parent[rb] = ra;
                size[ra] += size[rb];
            }
            answers[i] = pairs;  // viz: merge
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] notices = new int[m][2];
        for (int[] c : notices) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : pairCounts(n, notices)) out.append(x).append('\n');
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
