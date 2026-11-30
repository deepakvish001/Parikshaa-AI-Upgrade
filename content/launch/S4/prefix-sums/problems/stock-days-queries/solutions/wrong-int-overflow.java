import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the stock and the stock-days in int. A stock-days total over 2^31 - 1 wraps
    // around and prints a wrong (often negative) number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p2 = new int[n + 1];
        int stock = 0;
        for (int i = 1; i <= n; i++) {
            stock += in.nextInt();
            p2[i] = p2[i - 1] + stock;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            out.append(p2[r] - p2[l - 1]).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
