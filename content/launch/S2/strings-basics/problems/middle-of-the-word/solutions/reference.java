import java.io.*;
import java.util.*;

public class Main {
    // Odd length: one middle character. Even length: the two middle characters.
    static String middlePart(String s) {
        int n = s.length();
        int mid = n / 2;
        String part;
        if (n % 2 == 1) {
            part = s.substring(mid, mid + 1);  // viz: odd
        } else {
            part = s.substring(mid - 1, mid + 1);  // viz: even
        }
        return part;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = middlePart(s);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
