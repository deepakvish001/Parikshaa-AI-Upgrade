import java.io.*;
import java.util.*;

public class Main {
    // Return true if the slip can be read as balanced brackets.
    static boolean canBalance(String s) {
        int lo = 0, hi = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            lo += ch == '(' ? 1 : -1;
            hi += ch == ')' ? -1 : 1;
            if (hi < 0) return false;
            lo = Math.max(lo, 0);  // viz: step
        }
        return lo == 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(canBalance(in.next()) ? "YES" : "NO").append('\n');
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
