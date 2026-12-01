import java.util.*;

public class Main {
    // Check that every bracket ( ) [ ] { } is closed by the same kind, in the right order.
    // Other characters are skipped. Returns "balanced" or the first failure found.
    static String check(String s) {
        Deque<Character> st = new ArrayDeque<>();  // the openers that are still waiting for their closer
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                st.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                char want = (c == ')') ? '(' : (c == ']') ? '[' : '{';
                if (st.isEmpty())  // failure 1: a closer with nothing open
                    return "error at " + i + ": '" + c + "' has no opener";
                if (st.peek() != want)  // failure 2: the wrong kind is on top
                    return "error at " + i + ": '" + c + "' does not match '" + st.peek() + "'";
                st.pop();
            }
        }
        if (!st.isEmpty())  // failure 3: openers left at the end
            return "error at end: " + st.size() + " opener(s) never closed, top is '" + st.peek() + "'";
        return "balanced";
    }

    public static void main(String[] args) {
        String[] tests = {"{[()()]}", "a(b[c]{d}e)f", "", "([)]", "())", "(()", "}{", "((("};
        StringBuilder out = new StringBuilder();
        for (String s : tests) out.append("\"").append(s).append("\" -> ").append(check(s)).append("\n");

        // 300000 levels of nesting: a loop with our own stack has no depth limit
        String deep = "(".repeat(150000) + "[".repeat(150000) + "]".repeat(150000) + ")".repeat(150000);
        out.append("deep, length ").append(deep.length()).append(" -> ").append(check(deep)).append("\n");
        deep = deep.substring(0, deep.length() - 1) + "]";
        out.append("deep, last char changed -> ").append(check(deep)).append("\n");
        System.out.print(out);
    }
}
