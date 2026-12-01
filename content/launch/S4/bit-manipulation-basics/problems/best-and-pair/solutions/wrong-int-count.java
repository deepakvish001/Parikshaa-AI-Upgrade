import java.io.*;
import java.util.*;

public class Main {
    // Bug: the number of pairs c * (c - 1) / 2 is computed in int. For c = 2 * 10^5 the product is about
    // 4 * 10^10, past 2^31 - 1, and it wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cand = new int[n];
        for (int i = 0; i < n; i++) cand[i] = in.nextInt();
        int[] withb = new int[n];
        int size = n, ans = 0;
        for (int b = 29; b >= 0; b--) {
            int m = 0;
            for (int i = 0; i < size; i++)
                if (((cand[i] >> b) & 1) == 1) withb[m++] = cand[i];
            if (m >= 2) {
                int[] t = cand; cand = withb; withb = t;
                size = m;
                ans |= 1 << b;
            }
        }
        int pairs = size * (size - 1) / 2;
        System.out.println(ans + " " + pairs);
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
}
