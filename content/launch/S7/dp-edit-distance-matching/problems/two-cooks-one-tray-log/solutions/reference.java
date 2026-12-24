import java.io.*;
import java.util.*;

public class Main {
    static int fewestWrong(String a, String b, String c) {
        char[] one = a.toCharArray(), two = b.toCharArray(), log = c.toCharArray();
        int m = two.length, done = 0;
        int[] row = new int[m + 1];
        for (int j = 1; j <= m; j++) row[j] = row[j - 1] + (two[j - 1] != log[j - 1] ? 1 : 0);
        for (int i = 1; i <= one.length; i++) {
            row[0] += one[i - 1] != log[i - 1] ? 1 : 0;
            for (int j = 1; j <= m; j++) {
                char z = log[i + j - 1];
                row[j] = Math.min(row[j] + (one[i - 1] != z ? 1 : 0), row[j - 1] + (two[j - 1] != z ? 1 : 0));
            }
            done = row[m];  // viz: row
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        String c = in.next();
        System.out.println(fewestWrong(a, b, c));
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
