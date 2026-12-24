import java.io.*;
import java.util.*;

public class Main {
    // bill is in the order made. Count close pairs (gap at most d) with a sum divisible by m.
    static long countPairs(int n, int m, int d, int[] bill) {
        int[] seen = new int[m];
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            if (j > d) {
                seen[bill[j - d - 1] % m]--;  // viz: forget
            }
            int r = bill[j] % m;
            pairs += seen[(m - r) % m];  // viz: match
            seen[r]++;
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[] bill = new int[n];
        for (int i = 0; i < n; i++) bill[i] = in.nextInt();
        System.out.println(countPairs(n, m, d, bill));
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
