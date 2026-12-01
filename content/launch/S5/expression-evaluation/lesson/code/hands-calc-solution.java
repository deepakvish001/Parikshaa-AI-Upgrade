import java.io.*;
import java.util.*;

public class Main {
    static class DivByZero extends RuntimeException {}

    // 'u' is unary minus. Precedence: + - (1) < * / (2) < u (3).
    static int prec(char op) {
        if (op == '+' || op == '-') return 1;
        if (op == '*' || op == '/') return 2;
        return 3;
    }

    static void reduce(Deque<Long> vals, Deque<Character> ops) {
        char op = ops.pop();
        long b = vals.pop();
        if (op == 'u') { vals.push(-b); return; }
        long a = vals.pop();
        if (op == '+') vals.push(a + b);
        else if (op == '-') vals.push(a - b);
        else if (op == '*') vals.push(a * b);
        else {
            if (b == 0) throw new DivByZero();
            vals.push(a / b);
        }
    }

    static long calc(String s) {
        Deque<Long> vals = new ArrayDeque<>();
        Deque<Character> ops = new ArrayDeque<>();
        boolean expectNum = true;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (Character.isDigit(c)) {
                long x = 0;
                while (i < s.length() && Character.isDigit(s.charAt(i))) x = x * 10 + (s.charAt(i++) - '0');
                i--;
                vals.push(x);
                expectNum = false;
            } else if (c == '(') {
                ops.push(c);
            } else if (c == ')') {
                while (ops.peek() != '(') reduce(vals, ops);
                ops.pop();
                expectNum = false;
            } else if (c == '-' && expectNum) {
                ops.push('u');  // unary minus: pushed, never pops anything
            } else {
                while (!ops.isEmpty() && ops.peek() != '(' && prec(ops.peek()) >= prec(c)) reduce(vals, ops);
                ops.push(c);
                expectNum = true;
            }
        }
        while (!ops.isEmpty()) reduce(vals, ops);
        return vals.pop();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String line = br.readLine();
            try {
                out.append(calc(line)).append('\n');
            } catch (DivByZero e) {
                out.append("DIV0\n");
            }
        }
        System.out.print(out);
    }
}
