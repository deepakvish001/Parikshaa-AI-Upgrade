import java.io.*;
import java.util.*;

public class Main {
    static int shortestRow(String s) {
        int total = 0;
        boolean stuck = true;
        for (int i = 0; i < s.length(); i++) {
            total = (total + (s.charAt(i) == 'M' ? 1 : 2)) % 3;  // viz: leaf
            if (i > 0 && s.charAt(i) == s.charAt(i - 1)) stuck = false;
        }
        if (stuck) return s.length();
        return total == 0 ? 2 : 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(shortestRow(in.next())).append('\n');
        System.out.print(out);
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
