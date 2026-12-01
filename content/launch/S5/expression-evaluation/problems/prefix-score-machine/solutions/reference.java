import java.io.*;
import java.util.*;

public class Main {
    static long evaluatePrefix(String[] tokens) {
        // Prefix: scan from the RIGHT end. A number is pushed; an operator pops its two operands.
        long[] stk = new long[tokens.length];
        int top = 0;
        for (int i = tokens.length - 1; i >= 0; i--) {
            String tok = tokens[i];
            if (tok.equals("+") || tok.equals("-") || tok.equals("*")) {
                // The operand pushed last is the one written first: the LEFT operand.
                long a = stk[--top];
                long b = stk[--top];
                long val;
                if (tok.equals("+")) val = a + b;
                else if (tok.equals("-")) val = a - b;
                else val = a * b;
                stk[top++] = val;  // viz: apply
            } else {
                stk[top++] = Long.parseLong(tok);
            }
        }
        long result = stk[top - 1];  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            String[] tokens = in.nextLine().trim().split(" ");
            out.append(evaluatePrefix(tokens)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt() / in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    // The rest of the current line (after the last token read), or the next whole line.
    String nextLine() throws IOException {
        if (st != null && st.hasMoreTokens()) {
            StringBuilder sb = new StringBuilder(st.nextToken());
            while (st.hasMoreTokens()) sb.append(' ').append(st.nextToken());
            return sb.toString();
        }
        st = null;
        return br.readLine();
    }
}
