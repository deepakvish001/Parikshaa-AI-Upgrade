import java.io.*;
import java.util.*;

public class Main {
    // Bug: every value fits in int (at most 2 * 10^9), so the coder keeps the pair sum in int
    // too. 2 values near 2 * 10^9 add up to more than 2^31 - 1, and the sum wraps around to a
    // negative number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> best = new HashMap<>();
        int ans = -1;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            int s = 0;
            for (int y = x; y > 0; y /= 10) s += y % 10;
            Integer b = best.get(s);
            if (b != null) ans = Math.max(ans, b + x);
            best.put(s, b == null ? x : Math.max(b, x));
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
}
