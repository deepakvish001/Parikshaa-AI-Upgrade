import java.io.*;
import java.util.*;

public class Main {
    // Write x with a comma before every group of 3 digits, counted from the right.
    static String withCommas(long x) {
        String s = String.valueOf(x);
        String sign = "";
        if (s.charAt(0) == '-') {
            sign = "-";
            s = s.substring(1);
        }
        int size = s.length();
        StringBuilder r = new StringBuilder(sign);
        for (int i = 0; i < size; i++) {
            if (i > 0 && (size - i) % 3 == 0) {
                r.append(',');  // viz: comma
            }
            r.append(s.charAt(i));
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong();
            String answer = withCommas(x);
            out.append(answer).append('\n');  // viz: print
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
