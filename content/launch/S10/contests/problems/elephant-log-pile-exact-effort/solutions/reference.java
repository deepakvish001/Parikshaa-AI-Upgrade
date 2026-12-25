import java.io.*;
import java.util.*;

public class Main {
    // Return the first plan in dictionary order with total effort k, or "-1".
    static String planPile(int n, long k) {
        if (k < n || k > (long) n * (n + 1) / 2) return "-1";
        StringBuilder plan = new StringBuilder();
        long height = 0, left = n, need = k;
        while (left > 0) {
            if (height + 1 + (left - 1) <= need) {  // viz: step
                height++;
                need -= height;
                left--;
                plan.append('L');
            } else {
                height--;
                plan.append('U');
            }
        }
        for (long i = 0; i < height; i++) plan.append('U');
        return plan.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            out.append(planPile(n, k)).append('\n');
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
