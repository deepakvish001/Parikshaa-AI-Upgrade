import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        int n = s.length();
        // pre[i] = how many of the pairs (1, 2), ..., (i, i + 1) have the same letter. pre[0] = 0.
        int[] pre = new int[n];
        for (int i = 1; i < n; i++) {
            int same = (s.charAt(i - 1) == s.charAt(i)) ? 1 : 0;
            pre[i] = pre[i - 1] + same;  // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            // Pairs inside l..r have their left student in l..r - 1.
            int ans = pre[r - 1] - pre[l - 1];  // viz: query
            out.append(ans).append('\n');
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
