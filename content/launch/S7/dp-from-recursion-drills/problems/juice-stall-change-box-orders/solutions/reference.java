import java.io.*;
import java.util.*;

public class Main {
    static int queueWays(int a, int b, int c, int m) {
        int[] row = new int[b + 1];
        for (int i = 0; i <= a; i++) {
            int left = 0;
            for (int j = 0; j <= b; j++) {
                int box = c + i - j, value = 0;
                if (box >= 0 && box <= m) value = (i == 0 && j == 0) ? 1 : (row[j] + left) % 1000000007;
                row[j] = left = value;
            }  // viz: row
        }
        return row[b];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt(), m = in.nextInt();
        System.out.println(queueWays(a, b, c, m));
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
