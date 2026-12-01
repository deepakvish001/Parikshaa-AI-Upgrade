import java.io.*;
import java.util.*;

public class Main {
    // True if s is its first p characters written again and again:
    // box i must hold the same character as box i % p of the first block.
    static boolean repeatsWith(String s, int p) {
        int n = s.length();
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) != s.charAt(i % p)) return false;
        }
        return true;
    }

    // Try every block length p that divides n, from the smallest. p = n always works.
    static int smallestBlock(String s) {
        int n = s.length();
        for (int p = 1; p <= n; p++) {
            if (n % p == 0) {
                boolean ok = repeatsWith(s, p);  // viz: try
                if (ok) return p;
            }
        }
        return n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            int answer = smallestBlock(s);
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
