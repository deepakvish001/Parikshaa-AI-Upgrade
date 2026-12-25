import java.io.*;
import java.util.*;

public class Main {
    // c[i] is the price of the cut after square i (counting from 0).
    static long cheapestCuts(String s, int[] c) {
        int n = s.length();
        boolean[] pal = new boolean[n];
        long[] before = new long[n];
        long[] best = new long[n];
        for (int j = 0; j < n; j++) {
            if (j > 0) before[j] = best[j - 1] + c[j - 1];
            long low = before[j];
            for (int i = 0; i < j; i++) {
                pal[i] = s.charAt(i) == s.charAt(j) && (j - i < 3 || pal[i + 1]);
                if (pal[i]) low = Math.min(low, before[i]);
            }
            pal[j] = true;
            best[j] = low;  // viz: end
        }
        return best[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] c = new int[s.length() - 1];
        for (int i = 0; i < c.length; i++) c[i] = in.nextInt();
        System.out.println(cheapestCuts(s, c));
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
