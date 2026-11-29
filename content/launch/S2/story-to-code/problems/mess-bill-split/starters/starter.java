import java.io.*;
import java.util.*;

public class Main {
    // Return the answer lines, for example {"4 friends pay 167", "2 friends pay 166"}.
    // When the bill splits exactly, return only one line.
    static String[] splitBill(long T, long n) {
        String[] lines = new String[0];
        // TODO: your code here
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
