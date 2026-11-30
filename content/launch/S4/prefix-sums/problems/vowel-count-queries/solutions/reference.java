import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String s = in.next();
        // pre[i] = number of vowels among the first i letters. pre[0] = 0: no letters yet.
        int[] pre = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            char c = s.charAt(i - 1);   // the string is 0-based, so letter number i is charAt(i - 1)
            boolean vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
            pre[i] = pre[i - 1] + (vowel ? 1 : 0);   // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            int ans = pre[r] - pre[l - 1];
            out.append(ans).append('\n');   // viz: answer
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
