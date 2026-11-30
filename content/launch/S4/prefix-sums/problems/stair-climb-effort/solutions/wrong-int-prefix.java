import java.io.*;
import java.util.*;

// Mistake: keeps the prefix sums in an int. 3 gaps of 10^9 already pass 2^31 - 1, the sums wrap
// around, and long walks get wrong, even negative, answers.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n + 1];
        for (int i = 1; i <= n; i++) h[i] = in.nextInt();
        int[] pre = new int[n];
        for (int i = 1; i < n; i++) pre[i] = pre[i - 1] + Math.abs(h[i + 1] - h[i]);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int l = in.nextInt(), r = in.nextInt();
            if (l > r) { int t = l; l = r; r = t; }
            out.append(pre[r - 1] - pre[l - 1]).append('\n');
        }
        System.out.print(out);
    }
}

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
