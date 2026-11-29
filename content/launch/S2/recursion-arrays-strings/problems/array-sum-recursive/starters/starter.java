import java.io.*;
import java.util.*;

public class Main {
    // Return a[i] + a[i + 1] + ... + a[n - 1], using recursion (no loop).
    // Base case: i == n, nothing is left. Recursive case: a[i] + sumFrom(a, i + 1).
    static long sumFrom(long[] a, int i) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        System.out.println(sumFrom(a, 0));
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
