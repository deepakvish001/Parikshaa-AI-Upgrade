import java.io.*;
import java.util.*;

public class Main {
    // Return x with a comma before every group of 3 digits, counted from the right:
    // 1234567 gives "1,234,567" and -1000 gives "-1,000". Start from the digits of String.valueOf(x).
    static String withCommas(long x) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong();
            out.append(withCommas(x)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() and in.nextLong().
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
