import java.io.*;
import java.util.*;

public class Main {
    // Position i counts from 1, so it lives in box i - 1. It exists only when 1 <= i <= n.
    static String nthChar(String s, int i) {
        int n = s.length();
        if (i < 1 || i > n) return "OUT";
        return String.valueOf(s.charAt(i - 1));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int i = in.nextInt();
            String answer = nthChar(s, i);
            out.append(answer).append('\n');  // viz: answer
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt().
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
