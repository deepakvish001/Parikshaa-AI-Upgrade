import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the top with peek() before checking that the stack is not empty.
    // On an empty ArrayDeque peek() returns null, and unboxing null into a char
    // throws NullPointerException: a string like "))" crashes.
    static int longestBalancedPrefix(String s) {
        Deque<Character> st = new ArrayDeque<>();
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{' || c == '<') {
                st.push(c);
            } else {
                char top = st.peek();
                char need = c == ')' ? '(' : c == ']' ? '[' : c == '}' ? '{' : '<';
                if (top != need) break;
                st.pop();
                if (st.isEmpty()) best = i + 1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) out.append(longestBalancedPrefix(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
