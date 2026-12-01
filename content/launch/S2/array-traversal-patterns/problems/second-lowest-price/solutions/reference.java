import java.io.*;
import java.util.*;

public class Main {
    static final long NO_PRICE = Long.MAX_VALUE;  // bigger than every real price

    // first: the lowest price so far. second: the lowest price strictly above first.
    static long secondLowest(long[] a) {
        long first = NO_PRICE, second = NO_PRICE;
        for (int i = 0; i < a.length; i++) {
            long x = a[i];
            if (x < first) {
                second = first;
                first = x;  // viz: new-first
            } else if (x > first && x < second) {
                second = x;  // viz: new-second
            }
        }
        if (second == NO_PRICE) {
            return -1;  // viz: none
        }
        return second;  // viz: answer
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
