import java.util.*;

public class Main {
    static int prec(char op) {
        if (op == '^') return 3;
        if (op == '*' || op == '/') return 2;
        return 1;  // + and -
    }
    static boolean rightAssoc(char op) { return op == '^'; }

    // Shunting-yard: operands go straight to the output; operators wait on a stack.
    static String toPostfix(String s) {
        StringBuilder out = new StringBuilder();
        Deque<Character> ops = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (Character.isLetterOrDigit(c)) {  // a number like 12 or a name like x1
                int j = i;
                while (j < s.length() && Character.isLetterOrDigit(s.charAt(j))) j++;
                emit(out, s.substring(i, j));
                i = j - 1;
            } else if (c == '(') {
                ops.push(c);
            } else if (c == ')') {
                while (ops.peek() != '(') emit(out, String.valueOf(ops.pop()));
                ops.pop();  // drop the '(' itself
            } else {
                // Pop while the top must happen first: higher precedence, or equal and left-assoc.
                while (!ops.isEmpty() && ops.peek() != '(' &&
                       (prec(ops.peek()) > prec(c) || (prec(ops.peek()) == prec(c) && !rightAssoc(c)))) {
                    emit(out, String.valueOf(ops.pop()));
                }
                ops.push(c);
            }
        }
        while (!ops.isEmpty()) emit(out, String.valueOf(ops.pop()));
        return out.toString();
    }

    static void emit(StringBuilder out, String t) {
        if (out.length() > 0) out.append(' ');
        out.append(t);
    }

    static long power(long a, long e) {
        long r = 1;
        while (e-- > 0) r *= a;
        return r;
    }

    static long evalPostfix(String s) {
        Deque<Long> st = new ArrayDeque<>();
        for (String t : s.split(" ")) {
            if (Character.isDigit(t.charAt(0))) { st.push(Long.parseLong(t)); continue; }
            long b = st.pop();
            long a = st.pop();
            char op = t.charAt(0);
            st.push(op == '+' ? a + b : op == '-' ? a - b : op == '*' ? a * b : op == '/' ? a / b : power(a, b));
        }
        return st.peek();
    }

    public static void main(String[] args) {
        String[] exprs = {
            "a + b * c", "(a + b) * c", "a - b - c", "a ^ b ^ c",
            "a * b ^ 2 ^ c - d", "(x1 + 12) * (y - 3) / z",
            "100 - 20 - 30", "2 ^ 3 ^ 2", "(2 ^ 3) ^ 2", "2 * (7 - 3) ^ 2",
        };
        StringBuilder sb = new StringBuilder();
        for (String e : exprs) {
            String p = toPostfix(e);
            sb.append(e).append("  =>  ").append(p);
            if (Character.isDigit(e.charAt(0)) || (e.charAt(0) == '(' && Character.isDigit(e.charAt(1))))
                sb.append("  = ").append(evalPostfix(p));
            sb.append("\n");
        }
        System.out.print(sb);
    }
}
