import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Greedy from the top bit: keep bit b if at least k packets contain every bit kept so far plus b.
        int ans = 0;
        for (int b = 29; b >= 0; b--) {
            int cand = ans | (1 << b);
            int cnt = 0;
            for (int v : a)
                if ((v & cand) == cand) cnt++;
            if (cnt >= k) {
                ans = cand;   // viz: keep
            }
        }
        System.out.println(ans);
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
