import java.io.*;
import java.util.*;

public class Main {
    static long evaluatePostfix(String[] tokens) {
        long[] st = new long[tokens.length];  // the stack of numbers; st[sz - 1] is the top
        int sz = 0;
        for (String tok : tokens) {
            if (tok.equals("+") || tok.equals("-") || tok.equals("*")) {
                long b = st[--sz];  // the first pop is the RIGHT operand
                long a = st[--sz];  // the second pop is the LEFT operand
                long r;
                if (tok.equals("+")) r = a + b;
                else if (tok.equals("-")) r = a - b;
                else r = a * b;
                st[sz++] = r;  // viz: op
            } else {
                st[sz++] = Long.parseLong(tok);  // viz: num
            }
        }
        long ans = st[sz - 1];  // viz: done
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            String[] tokens = new String[k];
            for (int i = 0; i < k; i++) tokens[i] = in.next();
            out.append(evaluatePostfix(tokens)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
