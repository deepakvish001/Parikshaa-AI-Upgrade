import java.io.*;
import java.util.*;

public class Main {
    // Look at every pair of neighbours. The jump is the size of the change, so a drop counts too.
    // A jump can reach 4000000000, so it is a long, not an int.
    static long biggestJump(long[] a) {
        int n = a.length;
        long best = 0;
        for (int i = 1; i < n; i++) {
            long d = a[i] - a[i - 1];
            if (d < 0) d = -d;
            if (d > best) {  // viz: jump
                best = d;  // viz: record
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(biggestJump(a));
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
