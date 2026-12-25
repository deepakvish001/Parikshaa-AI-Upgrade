import java.io.*;
import java.util.*;

public class Main {
    // Return the tag number mod m.
    static long binNumber(String block, long r, long m) {
        long part = 0, shift = 1 % m;
        for (int i = 0; i < block.length(); i++) {
            part = (part * 10 + (block.charAt(i) - '0')) % m;
            shift = shift * 10 % m;
        }
        long value = 0;
        while (r > 0) {
            if ((r & 1) == 1) value = (value * shift + part) % m;
            part = (part * shift + part) % m;  // viz: double
            shift = shift * shift % m;
            r >>= 1;
        }
        return value;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String block = in.next();
        long r = in.nextLong(), m = in.nextLong();
        System.out.println(binNumber(block, r, m));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
