import java.util.*;

public class Main {
    static int prec(char op) { return op == '^' ? 3 : (op == '*' || op == '/') ? 2 : 1; }
    static boolean rightAssoc(char op) { return op == '^'; }

    static String join(List<String> v) {
        return v.isEmpty() ? "(empty)" : String.join(" ", v);
    }

    // Shunting-yard on single-digit tokens, printing the output and the operator stack
    // after every token. Then evaluate the postfix result.
    public static void main(String[] args) {
        String expr = "4 + 2 ^ 3 ^ 2 - 1";
        StringBuilder sb = new StringBuilder();
        sb.append("infix: ").append(expr).append("\n");
        List<String> out = new ArrayList<>();
        List<String> ops = new ArrayList<>();  // the end of the list is the top
        for (char c : expr.toCharArray()) {
            if (c == ' ') continue;
            String why;
            if (Character.isDigit(c)) {
                out.add(String.valueOf(c));
                why = "number -> output";
            } else {
                List<String> popped = new ArrayList<>();
                while (!ops.isEmpty() && (prec(top(ops)) > prec(c) ||
                                          (prec(top(ops)) == prec(c) && !rightAssoc(c)))) {
                    String t = ops.remove(ops.size() - 1);
                    popped.add(t);
                    out.add(t);
                }
                if (!popped.isEmpty()) why = "pop " + join(popped) + ", push " + c;
                else if (ops.isEmpty()) why = "empty stack, push " + c;
                else if (prec(top(ops)) < prec(c)) why = "top " + top(ops) + " is lower, push " + c;
                else why = "top " + top(ops) + " is equal but " + c + " is right-assoc, push " + c;
                ops.add(String.valueOf(c));
            }
            sb.append("'").append(c).append("' ").append(why)
              .append(" | out: ").append(join(out)).append(" | ops: ").append(join(ops)).append("\n");
        }
        List<String> popped = new ArrayList<>();
        while (!ops.isEmpty()) { String t = ops.remove(ops.size() - 1); popped.add(t); out.add(t); }
        sb.append("end: pop ").append(join(popped)).append(" | out: ").append(join(out)).append(" | ops: (empty)\n");

        Deque<Long> st = new ArrayDeque<>();  // evaluate the postfix
        for (String t : out) {
            if (Character.isDigit(t.charAt(0))) { st.push((long) (t.charAt(0) - '0')); continue; }
            long b = st.pop();
            long a = st.pop();
            long r = 1;
            if (t.equals("+")) r = a + b;
            else if (t.equals("-")) r = a - b;
            else if (t.equals("*")) r = a * b;
            else if (t.equals("/")) r = a / b;
            else for (int k = 0; k < b; k++) r *= a;
            st.push(r);
        }
        sb.append("value: ").append(st.peek()).append("\n");
        System.out.print(sb);
    }

    static char top(List<String> ops) { return ops.get(ops.size() - 1).charAt(0); }
}
