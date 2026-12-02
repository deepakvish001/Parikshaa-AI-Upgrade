import java.io.*;
import java.util.*;

// Wrong: the loop stops at b > 0, so bit 0 is never tried and an odd answer comes out 1 too small.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int ans = 0;
        for (int b = 29; b > 0; b--) {
            int cand = ans | (1 << b);
            int cnt = 0;
            for (int v : a)
                if ((v & cand) == cand) cnt++;
            if (cnt >= k) ans = cand;
        }
        System.out.println(ans);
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
