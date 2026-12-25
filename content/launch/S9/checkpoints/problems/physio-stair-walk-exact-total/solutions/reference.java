import java.io.*;
import java.util.*;

public class Main {
    // Return a walk of n minutes with effort s as a string of U and D, or "NO".
    static String stairWalk(int n, long s) {
        long m = n / 2;
        if (n % 2 == 1 || s < m || s > m * m || (s - m) % 2 == 1) return "NO";
        long extra = (s - m) / 2;
        char[] walk = new char[n];
        Arrays.fill(walk, 'D');
        for (int k = 0; k < m; k++) {
            int early = (int) Math.min(k, extra);  // viz: early
            extra -= early;
            walk[2 * k - early] = 'U';  // viz: place
        }
        return new String(walk);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int n = in.nextInt();
            long s = in.nextLong();
            out.append(stairWalk(n, s)).append('\n');
        }
        System.out.print(out);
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
