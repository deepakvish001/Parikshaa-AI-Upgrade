import java.util.*;

public class Main {
    // One expression written three ways. Prefix and postfix need no brackets.
    static long apply(long a, char op, long b) {
        if (op == '+') return a + b;
        if (op == '-') return a - b;
        if (op == '*') return a * b;
        return a / b;
    }

    static boolean isOp(String t) { return t.length() == 1 && "+-*/".indexOf(t.charAt(0)) >= 0; }

    static String[] split(String s) { return s.trim().split("\\s+"); }

    // Postfix: scan left to right. The first pop is the RIGHT operand.
    static long evalPostfix(String s) {
        Deque<Long> st = new ArrayDeque<>();
        for (String t : split(s)) {
            if (!isOp(t)) { st.push(Long.parseLong(t)); continue; }
            long b = st.pop();
            long a = st.pop();
            st.push(apply(a, t.charAt(0), b));
        }
        return st.peek();
    }

    // Prefix: scan right to left. Now the first pop is the LEFT operand.
    static long evalPrefix(String s) {
        String[] tk = split(s);
        Deque<Long> st = new ArrayDeque<>();
        for (int i = tk.length - 1; i >= 0; i--) {
            if (!isOp(tk[i])) { st.push(Long.parseLong(tk[i])); continue; }
            long a = st.pop();
            long b = st.pop();
            st.push(apply(a, tk[i].charAt(0), b));
        }
        return st.peek();
    }

    // Postfix back to infix: the same scan, but the stack holds strings, not numbers.
    static String postfixToInfix(String s) {
        Deque<String> st = new ArrayDeque<>();
        for (String t : split(s)) {
            if (!isOp(t)) { st.push(t); continue; }
            String b = st.pop();
            String a = st.pop();
            st.push("(" + a + " " + t + " " + b + ")");
        }
        return st.peek();
    }

    public static void main(String[] args) {
        String[][] rows = {
            {"(8 - 3) * (2 + 4)", "* - 8 3 + 2 4", "8 3 - 2 4 + *"},
            {"8 - 3 * 2 + 4", "+ - 8 * 3 2 4", "8 3 2 * - 4 +"},
            {"8 - (3 - (2 - 4))", "- 8 - 3 - 2 4", "8 3 2 4 - - -"},
        };
        StringBuilder out = new StringBuilder();
        for (String[] r : rows) {
            out.append("infix   ").append(r[0]).append("\n");
            out.append("prefix  ").append(r[1]).append(" = ").append(evalPrefix(r[1])).append("\n");
            out.append("postfix ").append(r[2]).append(" = ").append(evalPostfix(r[2])).append("\n");
            out.append("rebuilt ").append(postfixToInfix(r[2])).append("\n\n");
        }
        System.out.print(out);
    }
}
