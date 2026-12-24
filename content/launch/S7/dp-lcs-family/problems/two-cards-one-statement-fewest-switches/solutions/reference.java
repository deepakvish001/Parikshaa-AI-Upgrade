import java.io.*;
import java.util.*;

public class Main {
    static int fewestSwitches(String a, String b, String c) {
        int n = a.length(), m = b.length();
        int big = 1000000000;
        int[] fa = new int[m + 1];
        int[] fb = new int[m + 1];
        Arrays.fill(fa, big);
        Arrays.fill(fb, big);
        int best = big;
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i == 0 && j == 0) continue;
                char z = c.charAt(i + j - 1);
                int na = big, nb = big;
                if (i > 0 && a.charAt(i - 1) == z) na = (i == 1 && j == 0) ? 0 : Math.min(fa[j], fb[j] + 1);
                if (j > 0 && b.charAt(j - 1) == z) nb = (i == 0 && j == 1) ? 0 : Math.min(fb[j - 1], fa[j - 1] + 1);
                fa[j] = na;
                fb[j] = nb;
            }
            best = Math.min(fa[m], fb[m]);  // viz: row
        }
        return best < big ? best : -1;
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
