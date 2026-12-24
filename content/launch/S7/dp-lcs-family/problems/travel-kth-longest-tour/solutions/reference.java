import java.io.*;
import java.util.*;

public class Main {
    static int[][] places(String s) {
        int[][] t = new int[s.length() + 1][26];
        Arrays.fill(t[s.length()], -1);
        for (int i = s.length() - 1; i >= 0; i--) {
            t[i] = t[i + 1].clone();
            t[i][s.charAt(i) - 'a'] = i;
        }
        return t;
    }

    static String kthTour(String a, String b, long k) {
        int n = a.length(), m = b.length();
        long cap = 2000000000000L;
        int[][] na = places(a), nb = places(b);
        int[][] len = new int[n + 1][m + 1];
        for (int i = n - 1; i >= 0; i--)
            for (int j = m - 1; j >= 0; j--)
                len[i][j] = a.charAt(i) == b.charAt(j) ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
        long[][] ways = new long[n + 1][m + 1];
        for (long[] row : ways) Arrays.fill(row, 1);
        for (int i = n - 1; i >= 0; i--) {
            for (int j = m - 1; j >= 0; j--) {
                if (len[i][j] == 0) continue;
                long total = 0;
                for (int c = 0; c < 26; c++) {
                    int p = na[i][c], q = nb[j][c];
                    if (p >= 0 && q >= 0 && len[p + 1][q + 1] + 1 == len[i][j]) total += ways[p + 1][q + 1];
                }
                ways[i][j] = Math.min(total, cap);
            }
            long filled = ways[i][0];  // viz: row
        }
        if (len[0][0] == 0 || k > ways[0][0]) return "-1";
        StringBuilder tour = new StringBuilder();
        int i = 0, j = 0;
        while (len[i][j] > 0) {
            for (int c = 0; c < 26; c++) {
                int p = na[i][c], q = nb[j][c];
                if (p < 0 || q < 0 || len[p + 1][q + 1] + 1 != len[i][j]) continue;
                if (k > ways[p + 1][q + 1]) {
                    k -= ways[p + 1][q + 1];
                } else {
                    tour.append((char) ('a' + c));
                    i = p + 1;
                    j = q + 1;
                    break;
                }
            }
        }
        return tour.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        long k = in.nextLong();
        System.out.println(kthTour(a, b, k));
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
