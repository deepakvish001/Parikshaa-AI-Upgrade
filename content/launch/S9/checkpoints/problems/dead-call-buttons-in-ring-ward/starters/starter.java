import java.io.*;
import java.util.*;

public class Main {
    static int n, low, s, length;
    static long limit, used;

    static boolean ask(int bed) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return (((long) bed - s) % n + n) % n < length;
    }

    // low is the number L. ask(i) is true if the button of bed i is dead. Return {first, last}.
    static int[] findDead(int n, int low) {
        // TODO: your code here
        return new int[] {1, 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        low = in.nextInt();
        s = in.nextInt();
        length = in.nextInt();
        int bits = 0;
        while ((1L << bits) < low) bits++;
        limit = ((long) n + low - 1) / low + 2 * bits;
        // call your function and print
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
