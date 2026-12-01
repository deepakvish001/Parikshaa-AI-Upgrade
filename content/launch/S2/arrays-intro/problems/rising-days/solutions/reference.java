import java.io.*;
import java.util.*;

public class Main {
    // Count the days, from day 2 on, that are strictly warmer than the day before.
    static int countRisingDays(int[] a) {
        int n = a.length;
        int count = 0;
        for (int i = 1; i < n; i++) {
            if (a[i] > a[i - 1]) {  // viz: compare
                count++;  // viz: rise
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
