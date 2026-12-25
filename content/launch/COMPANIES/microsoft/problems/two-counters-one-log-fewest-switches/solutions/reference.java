import java.io.*;
import java.util.*;

public class Main {
    static int fewestSwitches(String a, String b, String c) {
        int n = a.length(), m = b.length();
        int far = c.length() + 1;
        int[] fa = new int[m + 1];
        int[] fb = new int[m + 1];
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i == 0 && j == 0) {
                    fa[0] = fb[0] = 0;
                    continue;
                }
                int x = far, y = far;
                if (i > 0 && a.charAt(i - 1) == c.charAt(i + j - 1)) x = Math.min(fa[j], fb[j] + 1);
                if (j > 0 && b.charAt(j - 1) == c.charAt(i + j - 1)) y = Math.min(fb[j - 1], fa[j - 1] + 1);
                fa[j] = x; fb[j] = y;  // viz: cell
            }
        }
        int best = Math.min(fa[m], fb[m]);
        return best < far ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        String c = in.next();
        System.out.println(fewestSwitches(a, b, c));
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
