import java.io.*;
import java.util.*;

public class Main {
    static int fewestFixes(String a, String b) {
        int m = b.length();
        int[] prev = new int[m + 1];
        for (int j = 0; j <= m; j++) prev[j] = j;
        for (int i = 1; i <= a.length(); i++) {
            int[] cur = new int[m + 1];
            cur[0] = i;
            for (int j = 1; j <= m; j++) {
                int best = prev[j - 1] + (a.charAt(i - 1) != b.charAt(j - 1) ? 1 : 0);
                best = Math.min(best, prev[j] + 1);
                cur[j] = Math.min(best, cur[j - 1] + 1);
            }
            prev = cur;  // viz: row
        }
        return prev[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(fewestFixes(a, b));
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
