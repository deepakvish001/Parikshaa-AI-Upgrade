import java.io.*;
import java.util.*;

public class Main {
    // ! binds tightest, then &, then ^, then |, and > (implies) is the weakest.
    static int precOf(char op) {
        if (op == '!') return 4;
        if (op == '&') return 3;
        if (op == '^') return 2;
        if (op == '|') return 1;
        return 0;  // '>'
    }

    static int[] vals = new int[200005];
    static char[] ops = new char[200005];
    static int vTop, oTop;

    static void applyTop() {
        // Pop one operator and its operand(s), push the result (1 = T, 0 = F).
        char op = ops[--oTop];
        int a, b, val;
        if (op == '!') {
            a = vals[--vTop];
            b = a;
            val = 1 - a;
        } else {
            b = vals[--vTop];  // right operand: pushed last
            a = vals[--vTop];
            if (op == '&') val = a & b;
            else if (op == '^') val = a ^ b;
            else if (op == '|') val = a | b;
            else val = (1 - a) | b;  // a > b is false only for T > F
        }
        vals[vTop++] = val;  // viz: reduce
    }

    static char evaluate(String s) {
        vTop = 0;
        oTop = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == 'T' || c == 'F') {
                vals[vTop++] = c == 'T' ? 1 : 0;
            } else if (c == '(' || c == '!') {
                // '!' is a prefix operator: nothing on its left belongs to it, so it pops nothing.
                ops[oTop++] = c;
            } else if (c == ')') {
                while (ops[oTop - 1] != '(') applyTop();
                oTop--;
            } else {
                // Pop while the top is stronger, or equally strong and c is left-associative.
                // '>' is right-associative: an equal '>' on top must wait.
                while (oTop > 0 && ops[oTop - 1] != '(' &&
                       (precOf(ops[oTop - 1]) > precOf(c) || (precOf(ops[oTop - 1]) == precOf(c) && c != '>')))
                    applyTop();
                ops[oTop++] = c;
            }
        }
        while (oTop > 0) applyTop();
        char result = vals[vTop - 1] == 1 ? 'T' : 'F';  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            out.append(evaluate(in.next())).append('\n');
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
