import java.io.*;
import java.util.*;

public class Main {
    static long fineOf(long d, long p) {
        // Each late day pays the rate of its own slab: days 1-7 pay 2, days 8-30 pay 5, later days pay 10.
        long raw;
        if (d <= 7) raw = 2 * d;
        else if (d <= 30) raw = 2 * 7 + 5 * (d - 7);
        else raw = 2 * 7 + 5 * 23 + 10 * (d - 30);
        // The fine is never more than the price of the book.
        long fine = raw <= p ? raw : p;  // viz: cap
        return fine;
    }

    static long[] lateFines(long[] days, long[] price) {
        int q = days.length;
        long[] fines = new long[q];
        for (int i = 0; i < q; i++) fines[i] = fineOf(days[i], price[i]);
        return fines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[] days = new long[q], price = new long[q];
        for (int i = 0; i < q; i++) {
            days[i] = in.nextLong();
            price[i] = in.nextLong();
        }
        long[] fines = lateFines(days, price);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            if (i > 0) out.append(' ');
            out.append(fines[i]);
        }
        System.out.println(out);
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
