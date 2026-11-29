import java.io.*;
import java.util.*;

public class Main {
    // Loop 1 adds every day. Loop 2 compares each day with the average without dividing:
    // a[i] >= total / n is the same as a[i] * n >= total, and it needs no decimals.
    static int countAtOrAbove(int[] a) {
        int n = a.length;
        long total = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            total += a[i];  // viz: add
        }
        for (int i = 0; i < n; i++) {
            if ((long) a[i] * n >= total) count++;  // viz: check
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countAtOrAbove(a));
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
