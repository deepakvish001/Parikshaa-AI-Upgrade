import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the slabs are right, but the bill is an int. For u above about 2.7 * 10^8,
    // 8 * (u - 300) passes 2^31 - 1 and wraps around to a wrong (often negative) bill.
    static int billFor(int u) {
        int bill = 50;
        bill += 3 * Math.min(u, 100);
        if (u > 100) bill += 5 * (Math.min(u, 300) - 100);
        if (u > 300) bill += 8 * (u - 300);
        return bill;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(billFor(in.nextInt()));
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
