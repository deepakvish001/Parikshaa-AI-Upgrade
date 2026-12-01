import java.io.*;
import java.util.*;

public class Main {
    // Mistake: & ^ | share one level (as if "and" and "or" were equal), so T|T&F is read as (T|T)&F.
    static int precOf(char op) {
        if (op == '!') return 4;
        if (op == '>') return 0;
        return 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            int[] vals = new int[s.length() + 1];
            char[] ops = new char[s.length() + 1];
            int vt = 0, ot = 0;
            for (char c : s.toCharArray()) {
                if (c == 'T' || c == 'F') vals[vt++] = c == 'T' ? 1 : 0;
                else if (c == '(' || c == '!') ops[ot++] = c;
                else if (c == ')') {
                    while (ops[ot - 1] != '(') { int[] r = red(vals, vt, ops[--ot]); vt = r[0]; }
                    ot--;
                } else {
                    while (ot > 0 && ops[ot - 1] != '(' &&
                           (precOf(ops[ot - 1]) > precOf(c) || (precOf(ops[ot - 1]) == precOf(c) && c != '>'))) {
                        int[] r = red(vals, vt, ops[--ot]); vt = r[0];
                    }
                    ops[ot++] = c;
                }
            }
            while (ot > 0) { int[] r = red(vals, vt, ops[--ot]); vt = r[0]; }
            out.append(vals[vt - 1] == 1 ? 'T' : 'F').append('\n');
        }
        System.out.print(out);
    }

    static int[] red(int[] vals, int vt, char op) {
        if (op == '!') { vals[vt - 1] = 1 - vals[vt - 1]; return new int[]{vt}; }
        int b = vals[--vt], a = vals[--vt];
        vals[vt++] = op == '&' ? (a & b) : op == '^' ? (a ^ b) : op == '|' ? (a | b) : ((1 - a) | b);
        return new int[]{vt};
    }
}
