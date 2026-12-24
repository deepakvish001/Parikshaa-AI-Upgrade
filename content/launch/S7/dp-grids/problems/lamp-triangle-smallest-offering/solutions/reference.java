import java.io.*;
import java.util.*;

public class Main {
    static int cheapestDescent(int[][] price) {
        int n = price.length;
        int[] best = price[n - 1].clone();
        for (int i = n - 2; i >= 0; i--) {
            for (int j = 0; j <= i; j++) {
                best[j] = price[i][j] + Math.min(best[j], best[j + 1]);  // viz: take
            }
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] price = new int[n][];
        for (int i = 0; i < n; i++) {
            price[i] = new int[i + 1];
            for (int j = 0; j <= i; j++) price[i][j] = in.nextInt();
        }
        System.out.println(cheapestDescent(price));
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
