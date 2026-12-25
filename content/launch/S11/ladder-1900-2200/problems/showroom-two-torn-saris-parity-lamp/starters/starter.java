import java.io.*;
import java.util.*;

public class Main {
    static int hiddenA, hiddenB, limitCalls, used = 0;

    static int ask(int[] items) {
        if (++used > limitCalls) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int c = 0;
        for (int v : items) if (v == hiddenA || v == hiddenB) c++;
        return c % 2;
    }

    // Use ask(list) and return the two torn saris, smaller first.
    static int[] findTorn(int n) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        hiddenA = in.nextInt();
        hiddenB = in.nextInt();
        int bits = 0;
        while (((n - 1) >> bits) > 0) bits++;
        limitCalls = 2 * bits - 1;
        // solve and print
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
