import java.util.*;

public class Main {
    // Split an expression into tokens. A '-' is UNARY (we write it "neg") when we expect
    // an operand: at the start, after '(' or after another operator.
    static List<String> tokenize(String s) {
        List<String> out = new ArrayList<>();
        boolean expectOperand = true;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (Character.isDigit(c)) {
                long x = 0;  // read every digit of the number, not just one
                while (i < s.length() && Character.isDigit(s.charAt(i))) x = x * 10 + (s.charAt(i++) - '0');
                i--;
                out.add(Long.toString(x));
                expectOperand = false;
            } else if (c == ')') {
                out.add(")");
                expectOperand = false;
            } else if (c == '-' && expectOperand) {
                out.add("neg");
            } else {  // '(' or a binary operator
                out.add(String.valueOf(c));
                expectOperand = true;
            }
        }
        return out;
    }

    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (String e : new String[]{"-3 * -(4 - -2)", "12 - -305", "7 -2", "(-8) - 1", "5 * (0 - 9)"}) {
            sb.append(e).append("  :");
            for (String t : tokenize(e)) sb.append(" [").append(t).append("]");
            sb.append("\n");
        }
        System.out.print(sb);
    }
}
