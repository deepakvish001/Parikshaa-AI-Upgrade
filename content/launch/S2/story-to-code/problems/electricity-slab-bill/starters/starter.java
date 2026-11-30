import java.io.*;
import java.util.*;

public class Main {
    // Return the bill for u units: 50 fixed, units 1-100 at 3, 101-300 at 5, the rest at 8.
    static long billFor(long u) {
        // TODO: your code here
        return 0;
    }

    // Return the bill of every meter, in the same order.
    static long[] allBills(long[] units) {
        int n = units.length;
        long[] bills = new long[n];
        // TODO: your code here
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
