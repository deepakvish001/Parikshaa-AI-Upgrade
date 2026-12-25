import java.io.*;
import java.util.*;

public class Main {
    static int marks(char right, char mark) {
        if (mark == '.') return 0;
        return right == mark ? 3 : -1;
    }

    // key.charAt(i) is the right option, sheet.charAt(i) is row i. Return the best total.
    static int bestScore(int n, String key, String sheet) {
        int above = 0;
        for (int i = 0; i < n; i++) above += marks(key.charAt(i), sheet.charAt(i));
        int best = above, below = 0;
        for (int p = n - 1; p >= 0; p--) {
            above -= marks(key.charAt(p), sheet.charAt(p));
            if (p + 1 < n) below += marks(key.charAt(p), sheet.charAt(p + 1));
            best = Math.max(best, above + below);  // viz: strike
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String key = in.next();
        String sheet = in.next();
        System.out.println(bestScore(n, key, sheet));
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
