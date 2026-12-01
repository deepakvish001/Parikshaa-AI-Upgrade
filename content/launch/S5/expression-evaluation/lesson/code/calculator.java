import java.util.*;

public class Main {
    // A calculator for + - * / % ^, brackets, unary minus and numbers of any length.
    // 'u' is unary minus. Precedence: + - (1) < * / % (2) < u (3) < ^ (4).
    static class CalcError extends RuntimeException {
        CalcError(String msg) { super(msg); }
    }

    static int prec(char op) {
        if (op == '+' || op == '-') return 1;
        if (op == '*' || op == '/' || op == '%') return 2;
        if (op == 'u') return 3;
        return 4;  // '^'
    }
    static boolean rightAssoc(char op) { return op == '^' || op == 'u'; }

    static long power(long a, long e) {
        if (e < 0) throw new CalcError("negative exponent");
        long r = 1;
        while (e > 0) {  // fast power: O(log e) steps
            if ((e & 1) == 1) r *= a;
            e >>= 1;
            if (e > 0) a *= a;
        }
        return r;
    }

    static void reduce(Deque<Long> vals, Deque<Character> ops) {
        char op = ops.pop();
        long b = vals.pop();
        if (op == 'u') { vals.push(-b); return; }  // unary: only one operand
        long a = vals.pop();
        if ((op == '/' || op == '%') && b == 0) throw new CalcError("division by zero");
        long r;
        if (op == '+') r = a + b;
        else if (op == '-') r = a - b;
        else if (op == '*') r = a * b;
        else if (op == '/') r = a / b;
        else if (op == '%') r = a % b;
        else r = power(a, b);
        vals.push(r);
    }

    static long calc(String s) {
        Deque<Long> vals = new ArrayDeque<>();
        Deque<Character> ops = new ArrayDeque<>();
        boolean expectNum = true;  // true at the start, after '(' and after an operator
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (expectNum) {
                if (Character.isDigit(c)) {
                    long x = 0;
                    while (i < s.length() && Character.isDigit(s.charAt(i))) x = x * 10 + (s.charAt(i++) - '0');
                    i--;
                    vals.push(x);
                    expectNum = false;
                } else if (c == '(') {
                    ops.push('(');
                } else if (c == '-') {
                    ops.push('u');  // a prefix operator never pops anything
                } else {
                    throw new CalcError("unexpected '" + c + "' at " + i);
                }
            } else {
                if (c == ')') {
                    while (!ops.isEmpty() && ops.peek() != '(') reduce(vals, ops);
                    if (ops.isEmpty()) throw new CalcError("extra ')' at " + i);
                    ops.pop();
                } else if ("+-*/%^".indexOf(c) >= 0) {
                    while (!ops.isEmpty() && ops.peek() != '(' &&
                           (prec(ops.peek()) > prec(c) || (prec(ops.peek()) == prec(c) && !rightAssoc(c))))
                        reduce(vals, ops);
                    ops.push(c);
                    expectNum = true;
                } else {
                    throw new CalcError("unexpected '" + c + "' at " + i);
                }
            }
        }
        if (expectNum) throw new CalcError("expression ends too early");
        while (!ops.isEmpty()) {
            if (ops.peek() == '(') throw new CalcError("missing ')'");
            reduce(vals, ops);
        }
        return vals.peek();
    }

    public static void main(String[] args) {
        String[] exprs = {
            "12 + 30 * 2", "(12 + 30) * 2", "2 ^ 3 ^ 2", "-2 ^ 2", "(-2) ^ 2",
            "10 - -3", "-(4 + 6) * 3", "-17 / 5", "-17 % 5", "100000 * 100000 * 1000",
            "2 ^ 62", "8 / (3 - 3)", "(1 + 2", "1 + 2)", "4 * + 5", "3 4", "2 ^ -1", "5 -",
        };
        StringBuilder out = new StringBuilder();
        for (String e : exprs) {
            out.append(e).append("  ->  ");
            try {
                out.append(calc(e)).append("\n");
            } catch (CalcError err) {
                out.append("error: ").append(err.getMessage()).append("\n");
            }
        }
        System.out.print(out);
    }
}
