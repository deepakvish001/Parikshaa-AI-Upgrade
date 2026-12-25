import java.io.*;
import java.util.*;

public class Main {
    // thalis[i] holds the dish counts of type i. Return the number of plates modulo 1000000007.
    static long countPlates(int[][] thalis) {
        long mod = 1000000007L;
        long total = 0;
        for (int[] sections : thalis) {
            long plates = 1;
            for (int c : sections) {
                plates = plates * c % mod;  // viz: pick
            }
            total = (total + plates) % mod;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[][] thalis = new int[k][];
        for (int i = 0; i < k; i++) {
            int m = in.nextInt();
            thalis[i] = new int[m];
            for (int j = 0; j < m; j++) thalis[i][j] = in.nextInt();
        }
        System.out.println(countPlates(thalis));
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
