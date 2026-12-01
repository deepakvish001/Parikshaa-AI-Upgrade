import java.io.*;
import java.util.*;

public class Main {
    // Is s[0..len-1] a mirror? 2 pointers from the ends, stopping at the first mismatch.
    static boolean mirrorPrefix(char[] s, int len) {
        int a = 0, b = len - 1;
        while (a < b && s[a] == s[b]) { a++; b--; }
        return a >= b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        // Try the prefix lengths from n down; the first prefix that is a mirror is the longest.
        int p = 1;
        for (int L = n; L >= 1; L--) {
            boolean mirror = mirrorPrefix(s, L);   // viz: check
            if (mirror) {
                p = L;
                break;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(n - p).append('\n');
        for (int i = n - 1; i >= p; i--) out.append(s[i]);   // s[p..n-1] reversed
        out.append(s).append('\n');
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
