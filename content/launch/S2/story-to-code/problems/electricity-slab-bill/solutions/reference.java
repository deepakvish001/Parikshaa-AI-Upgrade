import java.io.*;
import java.util.*;

public class Main {
    // The fixed 50, then each slab charges only the units that fall inside it.
    // 8 * 10^9 does not fit in an int, so the bill is a long.
    static long billFor(long u) {
        long bill = 50;
        bill += 3 * Math.min(u, 100);
        if (u > 100) bill += 5 * (Math.min(u, 300) - 100);
        if (u > 300) bill += 8 * (u - 300);
        return bill;
    }

    static long[] allBills(long[] units) {
        int n = units.length;
        long[] bills = new long[n];
        for (int i = 0; i < n; i++) {
            bills[i] = billFor(units[i]);  // viz: bill
        }
        return bills;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] units = new long[n];
        for (int i = 0; i < n; i++) units[i] = in.nextLong();
        long[] bills = allBills(units);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(bills[i]);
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
