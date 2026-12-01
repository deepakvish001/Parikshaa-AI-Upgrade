import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the window's highest and lowest reading in 2 plain variables. When a new reading
    // breaks the rule, it starts a fresh window at that reading, throwing away the readings just
    // before it, so a steady stretch that began inside the old window is cut short.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int best = 0, left = 0, hi = t[0], lo = t[0];
        for (int right = 0; right < n; right++) {
            hi = Math.max(hi, t[right]);
            lo = Math.min(lo, t[right]);
            if (hi - lo > k) {
                left = right;
                hi = t[right];
                lo = t[right];
            }
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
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
