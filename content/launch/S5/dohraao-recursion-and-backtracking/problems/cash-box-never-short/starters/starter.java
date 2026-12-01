import java.io.*;
import java.util.*;

public class Main {
    static int[] firstOrder;  // fill it with the first good list in dictionary order

    // Return the number of different lists of amounts that never make the box short.
    static long countOrders(int[] a, int c) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
        int n = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long count = countOrders(a, c);
        StringBuilder out = new StringBuilder();
        out.append(count).append('\n');
        if (count > 0) {
            for (int i = 0; i < n; i++) out.append(firstOrder[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
