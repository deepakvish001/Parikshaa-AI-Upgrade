import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th ticket for every k in ks.
    static String[] kthTickets(int d, long[] ks) {
        final long LIMIT = 1000000000000000000L;
        final int ROWS = 130;
        long[][] ways = new long[ROWS][10];
        for (int c = 0; c < 10; c++) ways[0][c] = 1;
        for (int r = 1; r < ROWS; r++)
            for (int c = 0; c < 10; c++) {
                long s = 0;
                for (int e = 0; e < 10; e++)
                    if (Math.abs(c - e) >= d) s = Math.min(LIMIT, s + ways[r - 1][e]);
                ways[r][c] = s;
            }
        String[] answers = new String[ks.length];
        for (int q = 0; q < ks.length; q++) {
            long k = ks[q];
            int length = 1;
            while (true) {
                long total = 0;
                for (int c = 1; c < 10; c++) total = Math.min(LIMIT, total + ways[length - 1][c]);
                if (k <= total) break;
                k -= total;
                length++;
            }
            StringBuilder out = new StringBuilder();
            for (int r = length - 1; r >= 0; r--)
                for (int c = 0; c < 10; c++) {
                    if ((out.length() == 0 && c == 0) || (out.length() > 0 && Math.abs(c - (out.charAt(out.length() - 1) - '0')) < d)) continue;
                    if (k > ways[r][c]) {  // viz: try
                        k -= ways[r][c];
                    } else {
                        out.append(c);
                        break;
                    }
                }
            answers[q] = out.toString();
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        int q = in.nextInt();
        long[] ks = new long[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextLong();
        System.out.println(String.join("\n", kthTickets(d, ks)));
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
