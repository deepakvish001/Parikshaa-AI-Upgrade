import java.io.*;
import java.util.*;

public class Main {
    static int fewestStrikes(String a, String b) {
        int m = b.length();
        int[] row = new int[m + 1];
        for (char c : a.toCharArray()) {
            int[] fresh = new int[m + 1];
            for (int j = 0; j < m; j++)
                fresh[j + 1] = c == b.charAt(j) ? row[j] + 1 : Math.max(row[j + 1], fresh[j]);
            row = fresh;  // viz: paper
        }
        return a.length() + m - 2 * row[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next();
        System.out.println(fewestStrikes(a, b));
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
