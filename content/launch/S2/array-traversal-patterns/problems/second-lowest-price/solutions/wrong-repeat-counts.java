import java.io.*;
import java.util.*;

public class Main {
    static final long NO_PRICE = Long.MAX_VALUE;

    // Wrong: uses x <= first, so a repeat of the lowest price pushes the lowest price itself
    // into second place. For 42 42 42 it answers 42 instead of NONE.
    static long secondLowest(long[] a) {
        long first = NO_PRICE, second = NO_PRICE;
        for (int i = 0; i < a.length; i++) {
            long x = a[i];
            if (x <= first) {
                second = first;
                first = x;
            } else if (x < second) {
                second = x;
            }
        }
        if (second == NO_PRICE) return -1;
        return second;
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
