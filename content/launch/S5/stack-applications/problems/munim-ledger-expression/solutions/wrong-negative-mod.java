// WRONG: takes (left - right) % MOD and -right % MOD as they are. In Java the result of % has the sign of the left
// side, so 3-5 gives -2 instead of 1000000005 and the answer printed can be negative.
import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Precedence: unary minus 'u' binds tightest, then '*', then binary '+' and '-'.
    static int prec(char op) {
        if (op == 'u') return 3;
        if (op == '*') return 2;
        return 1;
    }

    // Stacks on plain arrays: nums[0..nTop) and ops[0..oTop). The top is the last used cell.
    static long[] nums;
    static char[] ops;
    static int nTop, oTop;

    // Pop one operator and its operand(s), push the result back on nums.
    static void reduceTop() {
        char op = ops[--oTop];
        long right = nums[--nTop];
        long val;
        if (op == 'u') {
            val = -right % MOD;  // BUG: can be negative
        } else {
            long left = nums[--nTop];
            if (op == '+') val = (left + right) % MOD;
            else if (op == '-') val = (left - right) % MOD;  // BUG: Java % keeps the sign, so this can be negative
            else val = left * right % MOD;                                  // long: the product passes 2^31
        }
        nums[nTop++] = val;
    }

    static long evaluate(String s) {
        int n = s.length();
        nums = new long[n + 1];
        ops = new char[n + 1];
        nTop = 0;
        oTop = 0;
        boolean expectOperand = true;  // true at the start, after '(' and after any operator
        int i = 0;
        while (i < n) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                long v = 0;
                while (i < n && Character.isDigit(s.charAt(i))) v = v * 10 + (s.charAt(i++) - '0');
                nums[nTop++] = v % MOD;
                expectOperand = false;
                continue;
            }
            if (c == '(') {
                ops[oTop++] = c;
            } else if (c == ')') {
                while (ops[oTop - 1] != '(') reduceTop();
                oTop--;
                expectOperand = false;
            } else if (c == '-' && expectOperand) {
                // A minus where a number should start is unary: a prefix operator, push it and pop nothing.
                ops[oTop++] = 'u';
            } else {
                // A binary operator first finishes every waiting operator of the same or higher precedence.
                while (oTop > 0 && ops[oTop - 1] != '(' && prec(ops[oTop - 1]) >= prec(c)) reduceTop();
                ops[oTop++] = c;
                expectOperand = true;
            }
            i++;
        }
        while (oTop > 0) reduceTop();
        long result = nums[nTop - 1];
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            out.append(evaluate(in.next())).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
