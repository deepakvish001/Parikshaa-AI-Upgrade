import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return the n answers.
    static long[] bestPlans(int n, int ropes, int[] up, long[] worth) {
        // below: best plan of v's own side with one rope less. beyond: the same for the parent's side.
        long[] below = new long[n + 1], beyond = new long[n + 1], answer = new long[n];
        int levels = Math.min(ropes, 16);
        for (int level = 0; level <= levels; level++) {
            long[] total = worth.clone(), first = new long[n + 1], second = new long[n + 1];
            long[] nowBelow = new long[n + 1], nowBeyond = new long[n + 1];
            int[] who = new int[n + 1];
            for (int v = n; v >= 1; v--) {
                long now = (int) (total[v] + first[v]);
                nowBelow[v] = now;  // viz: up
                int p = up[v];
                long extra = now - below[v];
                total[p] += below[v];
                if (extra > first[p]) {
                    second[p] = first[p];
                    first[p] = extra;
                    who[p] = v;
                } else if (extra > second[p]) {
                    second[p] = extra;
                }
            }
            for (int v = 2; v <= n; v++) {
                int p = up[v];
                long now = total[p] - below[v] + (who[p] == v ? second[p] : first[p]);
                nowBeyond[v] = now;
                long extra = now - beyond[v];
                total[v] += beyond[v];
                if (extra > first[v]) {
                    second[v] = first[v];
                    first[v] = extra;
                    who[v] = 0;
                } else if (extra > second[v]) {
                    second[v] = extra;
                }
            }
            below = nowBelow;
            beyond = nowBeyond;
            for (int v = 1; v <= n; v++) answer[v - 1] = total[v] + first[v];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), ropes = in.nextInt();
        long[] worth = new long[n + 1];
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) worth[i] = in.nextLong();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : bestPlans(n, ropes, up, worth)) {
            if (out.length() > 0) out.append(' ');
            out.append(x);
        }
        System.out.println(out);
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
