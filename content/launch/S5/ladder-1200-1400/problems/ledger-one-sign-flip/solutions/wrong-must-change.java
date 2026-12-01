import java.io.*;
import java.util.*;

// Bug: always changes exactly one operator, taking the best change even when every change makes the
// total smaller. The statement allows changing nothing. With no operator at all it adds a huge
// negative sentinel.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String s = br.readLine().trim();
        int n = s.length();
        long[] value = new long[n + 1];
        int[] eff = new int[n + 1], gop = new int[n + 1];
        boolean[] had = new boolean[n + 1];
        int top = 0, op = 1, i = 0;
        boolean hasOp = false;
        eff[0] = 1;
        long best = Long.MIN_VALUE / 4;
        while (i < n) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') {
                long v = 0;
                while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') v = v * 10 + (s.charAt(i++) - '0');
                value[top] += op * v;
                if (hasOp) best = Math.max(best, -2L * eff[top] * op * v);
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
            } else {
                long v = value[top];
                int e = eff[top], o = gop[top];
                boolean h = had[top];
                top--;
                value[top] += o * v;
                if (h) best = Math.max(best, -2L * e * v);
            }
            i++;
        }
        System.out.println(value[0] + best);
    }
}
