import java.io.*;
import java.util.*;

public class Main {
    // Bug: never sorts. It takes the largest difference between neighbours in the input order,
    // which are not neighbours by weight.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long best = 0;
        for (int i = 1; i < n; i++) best = Math.max(best, Math.abs(a[i] - a[i - 1]));
        System.out.println(best);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
