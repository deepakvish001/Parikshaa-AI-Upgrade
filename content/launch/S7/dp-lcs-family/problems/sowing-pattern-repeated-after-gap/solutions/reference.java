import java.io.*;
import java.util.*;

public class Main {
    static int longestRepeat(String s, int g) {
        char[] t = s.toCharArray();
        int n = t.length;
        int[] prev = new int[n + 1];
        int[] cur = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (j - i >= g && t[j - 1] == t[i - 1]) cur[j] = prev[j - 1] + 1;
                else cur[j] = Math.max(prev[j], cur[j - 1]);
            }
            int[] swap = prev; prev = cur; cur = swap;  // viz: row
        }
        return prev[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int g = in.nextInt();
        System.out.println(longestRepeat(s, g));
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
