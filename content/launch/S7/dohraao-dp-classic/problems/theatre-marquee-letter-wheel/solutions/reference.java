import java.io.*;
import java.util.*;

public class Main {
    static int cheapestBoard(int K, String a, String b) {
        int m = b.length();
        int[] row = new int[m + 1];
        for (int j = 0; j <= m; j++) row[j] = j * K;
        for (int i = 1; i <= a.length(); i++) {
            int[] fresh = new int[m + 1];
            fresh[0] = i * K;
            for (int j = 0; j < m; j++) {
                int d = Math.abs(a.charAt(i - 1) - b.charAt(j));
                fresh[j + 1] = Math.min(row[j] + Math.min(d, 26 - d), Math.min(row[j + 1], fresh[j]) + K);
            }
            row = fresh;  // viz: tile
        }
        return row[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int K = in.nextInt();
        String a = in.next(), b = in.next();
        System.out.println(cheapestBoard(K, a, b));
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
