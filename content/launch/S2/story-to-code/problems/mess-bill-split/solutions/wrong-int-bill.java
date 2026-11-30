import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the bill T with nextInt (Integer.parseInt). A bill above 2147483647
    // rupees throws NumberFormatException, so the program crashes.
    static String[] splitBill(long T, long n) {
        long base = T / n;
        long r = T % n;
        if (r > 0) return new String[] { r + " friends pay " + (base + 1), (n - r) + " friends pay " + base };
        return new String[] { n + " friends pay " + base };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (String line : splitBill(T, n)) out.append(line).append('\n');
        System.out.print(out);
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
