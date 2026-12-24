import java.io.*;
import java.util.*;

public class Main {
    static int countSplits(String p, String s) {
        final int mod = 1000000007;
        char[] line = s.toCharArray();
        int m = line.length, full = 0;
        int[] row = new int[m + 1];
        row[0] = 1;
        for (char c : p.toCharArray()) {
            int[] next = new int[m + 1];
            if (c == '*') {
                int total = 0;
                for (int j = 0; j <= m; j++) {
                    total = (total + row[j]) % mod;
                    next[j] = total;
                }
            } else {
                for (int j = 1; j <= m; j++)
                    if (c == '?' || c == line[j - 1]) next[j] = row[j - 1];
            }
            row = next;
            full = row[m];  // viz: block
        }
        return full;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String s = in.next();
        System.out.println(countSplits(p, s));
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
