import java.io.*;
import java.util.*;

public class Main {
    static class DivByZero extends RuntimeException {}

    // Evaluate s: + - * / with precedence, brackets, unary minus, numbers of any length.
    // Throw DivByZero when a division by zero happens.
    static long calc(String s) {
        Deque<Long> vals = new ArrayDeque<>();
        Deque<Character> ops = new ArrayDeque<>();
        boolean expectNum = true;  // true at the start, after '(' and after an operator
        // TODO: walk s. Read every digit of a number into a long (Character.isDigit).
        // '(' is pushed; ')' reduces down to '('. A '-' when expectNum is true is unary.
        // Before pushing a binary operator, reduce while the top has the same or higher
        // precedence. At the end, reduce everything that is left.
        return 0;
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
