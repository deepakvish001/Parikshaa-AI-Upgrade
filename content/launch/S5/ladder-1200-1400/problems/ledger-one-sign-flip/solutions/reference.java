import java.io.*;
import java.util.*;

public class Main {
    // One pass with a stack of open brackets. For every term (a number or a bracket) we know its value
    // v and its sign eff in the whole line (the product of the operators in front of it and of all the
    // brackets around it). Changing the operator in front of that term changes the total by
    // -2 * eff * v. The stack is kept in parallel arrays with a top index.
    static long bestAfterOneFlip(String s) {
        int n = s.length();
        long[] value = new long[n + 1];
        int[] eff = new int[n + 1], gop = new int[n + 1];
        boolean[] had = new boolean[n + 1];
        int top = 0;
        value[0] = 0;
        eff[0] = 1;
        int op = 1;
        boolean hasOp = false;
        long best = 0;  // changing nothing is allowed
        int i = 0;
        while (i < n) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') {
                long v = 0;
                while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') v = v * 10 + (s.charAt(i++) - '0');
                int e = eff[top] * op;
                value[top] += op * v;  // viz: num
                if (hasOp) {
                    best = Math.max(best, -2L * e * v);
                }
                hasOp = false;
                continue;
            }
            if (c == '+' || c == '-') {
                op = (c == '+') ? 1 : -1;
                hasOp = true;
            } else if (c == '(') {
                top++;
                value[top] = 0;
                eff[top] = eff[top - 1] * op;
                gop[top] = op;
                had[top] = hasOp;
                op = 1;
                hasOp = false;
            } else {  // ')'
                long v = value[top];
                int e = eff[top], o = gop[top];
                boolean h = had[top];
                top--;
                value[top] += o * v;
                if (h) {
                    best = Math.max(best, -2L * e * v);  // viz: close
                }
            }
            i++;
        }
        return value[0] + best;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String s = br.readLine().trim();
        System.out.println(bestAfterOneFlip(s));
    }
}
