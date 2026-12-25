import java.io.*;
import java.util.*;

public class Main {
    // Return the shortened string.
    static String writeShort(String s) {
        StringBuilder out = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            int j = i;
            while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
            int length = j - i;
            out.append(length >= 3 ? "" + s.charAt(i) + length : s.substring(i, j));  // viz: block
            i = j;
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(writeShort(s));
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
