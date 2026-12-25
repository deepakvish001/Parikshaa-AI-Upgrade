import java.io.*;
import java.util.*;

public class Main {
    static long totalDifference(int n, int m, int[] w, int[] kit) {
        long total = 0;
        for (int b = 0; b < m; b++) {
            long c = 0;
            for (int x : kit) c += (x >> b) & 1;
            total += w[b] * c * (n - c);  // viz: bit
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] w = new int[m];
        int[] kit = new int[n];
        for (int i = 0; i < m; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) kit[i] = in.nextInt();
        System.out.println(totalDifference(n, m, w, kit));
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
