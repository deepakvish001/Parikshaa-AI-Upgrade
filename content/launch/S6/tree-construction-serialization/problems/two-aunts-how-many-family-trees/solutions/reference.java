import java.io.*;
import java.util.*;

public class Main {
    // Return the number of trees modulo 1000000007.
    static long countFamilies(int[] first, int[] last) {
        int n = first.length;
        int[] where = new int[n + 1];
        for (int i = 0; i < n; i++) where[last[i]] = i;
        long ways = 1;
        for (int i = 0; i + 1 < n; i++) {
            int p = first[i], after = where[first[i + 1]] + 1;
            ways = ways * (after < n && last[after] == p ? 2 : 1) % 1000000007;  // viz: pair
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] first = new int[n];
        int[] last = new int[n];
        for (int i = 0; i < n; i++) first[i] = in.nextInt();
        for (int i = 0; i < n; i++) last[i] = in.nextInt();
        System.out.println(countFamilies(first, last));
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
