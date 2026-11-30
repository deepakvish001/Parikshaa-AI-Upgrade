import java.io.*;
import java.util.*;

public class Main {
    static final long NO_PRICE = Long.MAX_VALUE;  // bigger than every real price

    // Return the second lowest DISTINCT price in a, or -1 if every price is the same.
    static long secondLowest(long[] a) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long answer = secondLowest(a);
        System.out.println(answer == -1 ? "NONE" : String.valueOf(answer));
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
