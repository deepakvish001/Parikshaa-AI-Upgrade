import java.io.*;
import java.util.*;

public class Main {
    // Both ends belong to the range, so both tests use <=, joined with &&.
    static int countInRange(int[] a, int lo, int hi) {
        int count = 0;
        for (int i = 0; i < a.length; i++) {
            if (lo <= a[i] && a[i] <= hi) {  // viz: check
                count++;  // viz: hit
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int lo = in.nextInt(), hi = in.nextInt();
        System.out.println(countInRange(a, lo, hi));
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
