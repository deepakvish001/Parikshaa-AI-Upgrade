import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        // Planks are 1-based. d has boxes 0..n + 1, because a painter with r = n writes to d[n + 1].
        int[] d = new int[n + 2];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            d[l] += 1;  // one more coat starts at plank l
            d[r + 1] -= 1;  // viz: paint
        }
        // The running sum of d is the number of coats: after adding d[i], cur is the coats on plank i.
        int cur = 0, ans = 0;
        for (int i = 1; i <= n; i++) {
            cur += d[i];
            if (cur >= k) {  // at least k coats, not exactly k
                ans += 1;  // viz: enough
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
