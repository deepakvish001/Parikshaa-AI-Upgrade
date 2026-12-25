import java.io.*;
import java.util.*;

public class Main {
    // counts[0] is flavour 1. Return the number of shelves modulo 1000000007.
    static long countShelves(int[] counts) {
        long mod = 1000000007L;
        if (counts[0] == 0) return 0;
        int[] left = counts.clone();
        left[0]--;
        int size = 0;
        for (int c : left) size += c;
        int[][] table = new int[size + 1][];
        for (int i = 0; i <= size; i++) {
            table[i] = new int[i + 1];
            table[i][0] = 1;
            table[i][i] = 1;
            for (int j = 1; j < i; j++) table[i][j] = (int) ((table[i - 1][j - 1] + (long) table[i - 1][j]) % mod);
        }
        long ways = 1;
        int total = 0;
        for (int c : left) {
            total += c;
            ways = ways * table[total][c] % mod;  // viz: flavour
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] counts = new int[m];
        for (int i = 0; i < m; i++) counts[i] = in.nextInt();
        System.out.println(countShelves(counts));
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
