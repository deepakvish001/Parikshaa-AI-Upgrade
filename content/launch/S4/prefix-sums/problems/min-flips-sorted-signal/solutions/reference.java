import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            String s = in.next();
            // pre[c] = how many '1' are among the first c lights
            int[] pre = new int[n + 1];
            for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s.charAt(i) == '1' ? 1 : 0);
            int ones = pre[n];
            int best = n;
            // cut c: lights 0..c-1 must be 0, lights c..n-1 must be 1; c = 0 and c = n are allowed
            for (int c = 0; c <= n; c++) {
                int leftOnes = pre[c];
                int rightZeros = (n - c) - (ones - pre[c]);
                int cost = leftOnes + rightZeros;
                best = Math.min(best, cost);   // viz: cut
            }
            out.append(best).append('\n');   // viz: answer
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
