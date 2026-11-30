import java.io.*;
import java.util.*;

public class Main {
    // Long.parseLong reads the digits into a 64-bit number and drops the leading zeros;
    // String.valueOf writes the number back as text.
    static String cleanAndDouble(String s) {
        long value = Long.parseLong(s);  // viz: parse
        long doubled = value * 2;  // viz: double
        return String.valueOf(value) + " " + String.valueOf(doubled);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = cleanAndDouble(s);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
