import java.io.*;
import java.util.*;

public class Main {
    // col[1..n] are the colours, col[0] and col[n + 1] are 0. Return the counts.
    static int[] matchingJoins(int n, int[] col, int[] cuts) {
        int[] left = new int[n + 2], right = new int[n + 2], out = new int[cuts.length];
        for (int i = 0; i < n + 2; i++) {
            left[i] = i - 1;
            right[i] = i + 1;
        }
        int same = 0;
        for (int i = 1; i < n; i++) if (col[i] == col[i + 1]) same++;
        for (int k = 0; k < cuts.length; k++) {
            int x = cuts[k], a = left[x], b = right[x];
            if (col[a] == col[x]) same--;
            if (col[x] == col[b]) same--;
            if (a > 0 && b <= n && col[a] == col[b]) same++;
            right[a] = b;
            left[b] = a;
            out[k] = same;  // viz: cut
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] col = new int[n + 2], cuts = new int[q];
        for (int i = 1; i <= n; i++) col[i] = in.nextInt();
        for (int i = 0; i < q; i++) cuts[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : matchingJoins(n, col, cuts)) out.append(out.length() > 0 ? " " : "").append(v);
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
