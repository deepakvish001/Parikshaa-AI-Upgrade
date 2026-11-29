import java.io.*;
import java.util.*;

public class Main {
    // Box i pairs with box n - 1 - i. There are n / 2 pairs; if n is odd, box n / 2 is left alone.
    static void printPairs(int[] a, StringBuilder out) {
        int n = a.length;
        int m = n / 2;
        for (int i = 0; i < m; i++) {
            int j = n - 1 - i;
            out.append(a[i]).append(' ').append(a[j]).append('\n');  // viz: pair
        }
        if (n % 2 == 1) {
            out.append(a[m]).append('\n');  // viz: middle
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        printPairs(a, out);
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
