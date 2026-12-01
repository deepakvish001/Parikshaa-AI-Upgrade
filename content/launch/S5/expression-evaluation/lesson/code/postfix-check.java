import java.util.*;

public class Main {
    static long apply(long a, char op, long b) {
        if (op == '+') return a + b;
        if (op == '-') return a - b;
        if (op == '*') return a * b;
        return a / b;  // Java division rounds toward zero
    }

    // Evaluate a postfix line with long. Return the value, or the first problem found.
    static String evalPostfix(String s) {
        Deque<Long> st = new ArrayDeque<>();
        int pos = 0;
        for (String t : s.trim().split("\\s+")) {
            pos++;
            // "-5" is a number; "-" alone is an operator.
            boolean number = Character.isDigit(t.charAt(0)) ||
                             (t.length() > 1 && t.charAt(0) == '-' && Character.isDigit(t.charAt(1)));
            if (number) { st.push(Long.parseLong(t)); continue; }
            if (t.length() != 1 || "+-*/".indexOf(t.charAt(0)) < 0)
                return "error: unknown token " + t;
            if (st.size() < 2)
                return "error: token " + pos + " (" + t + ") needs 2 values, stack has " + st.size();
            long b = st.pop();  // right operand
            long a = st.pop();  // left operand
            if (t.charAt(0) == '/' && b == 0) return "error: division by zero at token " + pos;
            st.push(apply(a, t.charAt(0), b));
        }
        if (st.size() != 1) return "error: " + st.size() + " values left, expected 1";
        return Long.toString(st.peek());
    }

    public static void main(String[] args) {
        String[] lines = {
            "9 4 - 6 *",
            "-12 5 /",
            "7 -3 -",
            "250000 400000 * 30000 *",
            "4 +",
            "3 4 5 +",
            "6 2 2 - /",
            "2 x *",
        };
        StringBuilder out = new StringBuilder();
        for (String s : lines) out.append(s).append("  ->  ").append(evalPostfix(s)).append("\n");
        System.out.print(out);
    }
}
