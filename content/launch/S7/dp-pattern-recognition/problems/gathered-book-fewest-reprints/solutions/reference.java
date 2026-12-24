import java.io.*;
import java.util.*;

public class Main {
    static int fewestReprints(String a, String b, String c) {
        int n = a.length(), m = b.length();
        int[] row = new int[m + 1];
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i + j == 0) continue;
                char page = c.charAt(i + j - 1);
                int fromA = i > 0 ? row[j] + (a.charAt(i - 1) != page ? 1 : 0) : 1000000000;
                int fromB = j > 0 ? row[j - 1] + (b.charAt(j - 1) != page ? 1 : 0) : 1000000000;
                row[j] = Math.min(fromA, fromB);  // viz: page
            }
        }
        return row[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next(), c = in.next();
        System.out.println(fewestReprints(a, b, c));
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
