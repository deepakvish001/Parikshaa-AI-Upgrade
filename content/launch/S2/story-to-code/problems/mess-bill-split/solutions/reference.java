import java.io.*;
import java.util.*;

public class Main {
    // Everyone pays the same base share; the leftover rupees go one each to the first r friends.
    static String[] splitBill(long T, long n) {
        long base = T / n;  // viz: base
        long r = T % n;     // viz: extra
        String[] lines;
        if (r > 0) {
            lines = new String[2];
            lines[0] = r + " friends pay " + (base + 1);  // viz: more
            lines[1] = (n - r) + " friends pay " + base;  // viz: rest
        } else {
            lines = new String[1];
            lines[0] = n + " friends pay " + base;  // viz: rest
        }
        // Check (step 4): the shares add back to the whole bill.
        long paid = r * (base + 1) + (n - r) * base;  // viz: check
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long T = in.nextLong(), n = in.nextLong();
        String[] lines = splitBill(T, n);
        StringBuilder out = new StringBuilder();
        for (String line : lines) out.append(line).append('\n');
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
