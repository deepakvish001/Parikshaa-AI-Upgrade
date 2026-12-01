import java.io.*;
import java.util.*;

public class Main {
    // Wrong: starts the count at 1, as if day 1 were a rising day. Day 1 has no day before
    // it, so it can never be warmer than "yesterday", and every answer comes out 1 too big.
    static int countRisingDays(int[] a) {
        int n = a.length;
        int count = 1;
        for (int i = 1; i < n; i++) {
            if (a[i] > a[i - 1]) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRisingDays(a));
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
