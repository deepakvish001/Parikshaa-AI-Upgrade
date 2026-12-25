import java.io.*;
import java.util.*;

public class Main {
    // Return heights 1..n in an order whose strips add up to S, or an empty array if there is none.
    static int[] jointStrips(int n, long S) {
        long missing = (long) n * (n - 1) / 2 - S;
        long half = (n - 1) / 2;
        if (missing < 0 || missing > half * (n - 1 - half)) return new int[0];
        int[] own = new int[n + 1], after = new int[n + 1], row = new int[n];
        Arrays.fill(own, 1);
        own[n] = 0;
        for (int w = 1; missing > 0; w++) {
            int d = (int) Math.min(missing, n - 2 * w);
            own[w + d] = 0;
            own[w] = 2;
            missing -= d;
        }
        int[] first = new int[n], last = new int[n];
        int top = 0;
        for (int h = n; h >= 1; h--) {
            if (own[h] == 0) {
                first[top] = h;
                last[top++] = h;  // viz: start
            } else if (own[h] == 1) {
                after[last[top - 1]] = h;
                last[top - 1] = h;  // viz: extend
            } else {
                top--;
                after[last[top - 1]] = h;
                after[h] = first[top];
                last[top - 1] = last[top];  // viz: join
            }
        }
        int at = 0;
        for (int h = first[0]; h != 0; h = after[h]) row[at++] = h;
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long S = in.nextLong();
            int[] row = jointStrips(n, S);
            if (row.length == 0) out.append(-1);
            for (int i = 0; i < row.length; i++) out.append(i > 0 ? " " : "").append(row[i]);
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
