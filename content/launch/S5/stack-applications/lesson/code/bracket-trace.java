import java.util.*;

public class Main {
    // The dry run: check one string and print the stack after every character.
    static String show(Deque<Character> st) {
        if (st.isEmpty()) return "(empty)";
        StringBuilder b = new StringBuilder();
        Iterator<Character> it = st.descendingIterator();  // bottom first, so the top is on the right
        while (it.hasNext()) b.append(it.next());
        return b.toString();
    }

    public static void main(String[] args) {
        String s = "[(){}]}";
        System.out.println("check \"" + s + "\"");
        Deque<Character> st = new ArrayDeque<>();
        boolean ok = true;
        for (int i = 0; i < s.length() && ok; i++) {
            char c = s.charAt(i);
            System.out.print("i=" + i + " '" + c + "': ");
            if (c == '(' || c == '[' || c == '{') {
                st.push(c);
                System.out.println("open, push -> stack " + show(st));
            } else {
                char want = (c == ')') ? '(' : (c == ']') ? '[' : '{';
                if (st.isEmpty()) {
                    System.out.println("stack is empty, no opener -> error at " + i);
                    ok = false;
                } else if (st.peek() != want) {
                    System.out.println("top '" + st.peek() + "' does not match -> error at " + i);
                    ok = false;
                } else {
                    st.pop();
                    System.out.println("top '" + want + "' matches, pop -> stack " + show(st));
                }
            }
        }
        if (ok && !st.isEmpty()) ok = false;
        System.out.println("result: " + (ok ? "balanced" : "not balanced"));
    }
}
