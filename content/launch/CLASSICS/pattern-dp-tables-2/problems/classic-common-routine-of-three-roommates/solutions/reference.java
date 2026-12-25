import java.io.*;
import java.util.*;

public class Main {
    // Return the length of the longest subsequence that a, b and c all share.
    static int commonRoutine(String a, String b, String c) {
        int p = b.length(), q = c.length();
        int[][] now = new int[p + 1][q + 1];
        for (int i = 0; i < a.length(); i++) {
            char x = a.charAt(i);
            int[][] old = new int[p + 1][];
            for (int j = 0; j <= p; j++) old[j] = now[j].clone();
            for (int j = 0; j < p; j++) {
                for (int k = 0; k < q; k++) {
                    if (x == b.charAt(j) && x == c.charAt(k))
                        now[j + 1][k + 1] = old[j][k] + 1;  // viz: match
                    else
                        now[j + 1][k + 1] = Math.max(old[j + 1][k + 1], Math.max(now[j][k + 1], now[j + 1][k]));
                }
            }
        }
        return now[p][q];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        String c = in.next();
        System.out.println(commonRoutine(a, b, c));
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
