import java.util.*;

public class Main {
    // Postfix: numbers go on the stack; an operator pops b (top) then a, and pushes a op b.
    static long apply(long a, char op, long b) {
        if (op == '+') return a + b;
        if (op == '-') return a - b;
        if (op == '*') return a * b;
        return a / b;
    }

    static long evalPostfix(String s) {
        Deque<Long> st = new ArrayDeque<>();
        for (String tok : s.trim().split("\\s+")) {
            if (Character.isDigit(tok.charAt(0))) {
                st.push(Long.parseLong(tok));
            } else {
                long b = st.pop();  // the top is the RIGHT operand
                long a = st.pop();
                st.push(apply(a, tok.charAt(0), b));
            }
        }
        return st.peek();
    }

    static int prec(char op) { return (op == '+' || op == '-') ? 1 : 2; }

    static Deque<Long> vals;
    static Deque<Character> ops;

    static void reduce() {
        long b = vals.pop();
        long a = vals.pop();
        char op = ops.pop();
        vals.push(apply(a, op, b));
    }

    // Infix with two stacks: values and operators. Before pushing an operator, finish every
    // operator on top with the same or higher precedence (same: left to right).
    static long evalInfix(String s) {
        vals = new ArrayDeque<>();
        ops = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (Character.isDigit(c)) {
                long x = 0;
                while (i < s.length() && Character.isDigit(s.charAt(i))) x = x * 10 + (s.charAt(i++) - '0');
                i--;
                vals.push(x);
            } else if (c == '(') {
                ops.push(c);
            } else if (c == ')') {
                while (ops.peek() != '(') reduce();
                ops.pop();  // drop the '('
            } else {
                while (!ops.isEmpty() && ops.peek() != '(' && prec(ops.peek()) >= prec(c)) reduce();
                ops.push(c);
            }
        }
        while (!ops.isEmpty()) reduce();
        return vals.peek();
    }

    public static void main(String[] args) {
        for (String p : new String[]{"2 3 4 * +", "5 1 2 + 4 * + 3 -", "10 3 -", "20 4 /"})
            System.out.println("postfix " + p + " = " + evalPostfix(p));
        for (String e : new String[]{"2 + 3 * 4", "(2 + 3) * 4", "10 - 4 - 3", "100 / 10 / 5", "2 * (3 + 4) - 5 * (6 - 4)"})
            System.out.println("infix " + e + " = " + evalInfix(e));
    }
}
