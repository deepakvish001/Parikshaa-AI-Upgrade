import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n + 1];   // a[1..n]
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // TODO: find the smallest j that has an i with j - i <= k and |a[i] - a[j]| <= t,
        // and for it the largest such i. Print "i j", or -1 if there is none.
        System.out.println("0 0");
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
