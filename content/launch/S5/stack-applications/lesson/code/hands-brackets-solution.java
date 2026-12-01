import java.io.*;
import java.util.*;

public class Main {
    // Returns -1 if every bracket ( ) [ ] { } in s is matched. Otherwise returns the index
    // (from 0) of the first closer that has no opener or the wrong opener; if there is no
    // such closer but openers are left at the end, the index of the last opener still open.
    static int firstError(String s) {
        Deque<Integer> st = new ArrayDeque<>();  // indexes of open brackets, not the chars
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                st.push(i);
            } else if (c == ')' || c == ']' || c == '}') {
                char want = (c == ')') ? '(' : (c == ']') ? '[' : '{';
                Integer top = st.peek();  // null when empty: check before using it as an int
                if (top == null || s.charAt(top) != want) return i;
                st.pop();
            }
        }
        return st.isEmpty() ? -1 : st.peek();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int e = firstError(br.readLine().trim());
            out.append(e < 0 ? "YES" : "NO " + e).append('\n');
        }
        System.out.print(out);
    }
}
