import java.io.*;
import java.util.*;

public class Main {
    // Return the number on token k as a string.
    static String kthToken(String keys, long k) {
        int d = keys.length();
        int shift = keys.charAt(0) == '0' ? 0 : 1;
        StringBuilder out = new StringBuilder();
        while (k > 0) {
            k -= shift;
            out.append(keys.charAt((int) (k % d)));  // viz: digit
            k /= d;
        }
        return out.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String keys = in.next();
        long k = in.nextLong();
        System.out.println(kthToken(keys, k));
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
