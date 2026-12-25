import java.io.*;
import java.util.*;

// Write OrderException and its three subclasses here.
class OrderException extends Exception {
}

public class Main {
    static int book(int[] stock, int[][] order, int[] back) throws OrderException {
        // TODO: your code here
        return 0;
    }

    static String place(int[] stock, int[][] order) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] stock = new int[n + 1];
        for (int i = 1; i <= n; i++) stock[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int[][] order = new int[k][2];
            for (int i = 0; i < k; i++) {
                order[i][0] = in.nextInt();
                order[i][1] = in.nextInt();
            }
            out.append(place(stock, order)).append('\n');
        }
        for (int i = 1; i <= n; i++) out.append(stock[i]).append(i < n ? " " : "\n");
        System.out.print(out);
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
