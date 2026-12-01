import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long boxValue(String s) {
        // st[k] is the value collected so far inside the k-th box that is still open;
        // st[0] is the table itself (the whole row of outer boxes).
        long[] st = new long[s.length() / 2 + 2];
        int top = 0;
        st[0] = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                st[++top] = 0;  // viz: open
            } else {
                long inside = st[top--];
                long val;
                if (s.charAt(i - 1) == '(') val = 1;  // an empty box: worth 1 rupee
                else val = 2 * inside % MOD;  // a box with things in it: twice what is inside
                st[top] = (st[top] + val) % MOD;  // viz: close
            }
        }
        return st[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(boxValue(s));
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
