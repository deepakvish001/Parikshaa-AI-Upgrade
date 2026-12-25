import java.io.*;
import java.util.*;

public class Main {
    static int mostWins(int n, int m, int d, int[] h, int[] v) {
        Arrays.sort(h);
        Arrays.sort(v);
        int wins = 0;
        for (int x : h) {
            if (wins < m && x - v[wins] >= d) {  // viz: try
                wins++;
            }
        }
        return wins;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[] h = new int[n];
        int[] v = new int[m];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < m; i++) v[i] = in.nextInt();
        System.out.println(mostWins(n, m, d, h, v));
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
