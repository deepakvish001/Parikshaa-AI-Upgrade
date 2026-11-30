import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        // ArrayDeque<Character> is the stack (not java.util.Stack): push, peek, pop.
        // pop() on an empty ArrayDeque throws, and peek() returns null, so check isEmpty() first.
        ArrayDeque<Character> st = new ArrayDeque<>();
        for (int k = 0; k < t; k++) {
            String s = br.readLine().trim();
            st.clear();
            int depth = 0;
            boolean ok = true;
            for (int i = 0; i < s.length(); i++) {
                char c = s.charAt(i);
                if (c == '(' || c == '[' || c == '{') {
                    st.push(c);                                                // viz: open
                    depth = Math.max(depth, st.size());
                } else {
                    char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                    if (!st.isEmpty() && st.peek() == want) {
                        st.pop();                                              // viz: close
                    } else {
                        ok = false;                                            // viz: bad
                        break;
                    }
                }
            }
            if (ok && st.isEmpty()) {
                out.append("YES ").append(depth).append('\n');                 // viz: yes
            } else {
                out.append("NO\n");                                            // viz: no
            }
        }
        System.out.print(out);
    }
}
