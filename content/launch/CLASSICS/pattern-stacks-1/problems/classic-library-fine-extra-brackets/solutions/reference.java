import java.io.*;
import java.util.*;

public class Main {
    // Return true if some pair of brackets in s is useless.
    static boolean uselessPair(String s) {
        boolean[] hasOp = new boolean[s.length()];
        int top = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                hasOp[top++] = false;  // viz: open
            } else if (ch == ')') {
                boolean inner = hasOp[--top];  // viz: close
                if (!inner) return true;
            } else if ((ch < 'a' || ch > 'z') && top > 0) {
                hasOp[top - 1] = true;  // viz: op
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(uselessPair(s) ? "yes" : "no");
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
