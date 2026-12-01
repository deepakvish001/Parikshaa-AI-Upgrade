import java.util.*;

public class Main {
    // Mixed example 2: open a packed note. "3[ab]" means "ababab", and brackets nest.
    // The newest open bracket closes first, so we keep two stacks.

    static String unpack(String s) {
        ArrayDeque<Integer> counts = new ArrayDeque<>();        // ArrayDeque, not the old Stack class
        ArrayDeque<StringBuilder> before = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int num = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) {
                num = num * 10 + (c - '0');        // counts may have more than one digit
            } else if (c == '[') {
                counts.push(num);
                before.push(cur);
                num = 0;
                cur = new StringBuilder();         // a new builder, not the same object again
            } else if (c == ']') {
                if (counts.isEmpty()) return "bad note";   // pop() on an empty deque throws
                int k = counts.pop();
                String part = cur.toString();
                cur = before.pop();
                for (int r = 0; r < k; r++) cur.append(part);
            } else {
                cur.append(c);
            }
        }
        if (!counts.isEmpty()) return "bad note";
        return cur.toString();
    }

    public static void main(String[] args) {
        String[] notes = {"3[ab]", "2[x3[y]]z", "a2[b2[c]]d", "10[a]", "2[ab"};
        for (String s : notes) {
            String out = unpack(s);
            System.out.println(s + " -> " + out);
        }
    }
}
