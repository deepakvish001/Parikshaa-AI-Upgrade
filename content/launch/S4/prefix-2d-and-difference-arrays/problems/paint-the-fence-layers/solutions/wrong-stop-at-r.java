import java.io.*;
import java.util.*;

// Mistake: writes d[r] -= 1 instead of d[r + 1] -= 1. The coat then stops before plank r, so the
// last plank of every range loses its coat (and a 1-plank range paints nothing).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] d = new int[n + 2];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            d[l] += 1;
            d[r] -= 1;
        }
        int cur = 0, ans = 0;
        for (int i = 1; i <= n; i++) {
            cur += d[i];
            if (cur >= k) ans++;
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
