import java.io.*;
import java.util.*;

public class Main {
    // Bug: at a closer it calls st.pop() without checking isEmpty(). On an empty ArrayDeque,
    // pop() throws NoSuchElementException, so a string that starts with a closer, like ")(",
    // crashes the program.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        ArrayDeque<Character> st = new ArrayDeque<>();
        for (int k = 0; k < t; k++) {
            String s = br.readLine().trim();
            st.clear();
            int depth = 0;
            boolean ok = true;
            for (int i = 0; i < s.length(); i++) {
                char c = s.charAt(i);
                if (c == '(' || c == '[' || c == '{') {
                    st.push(c);
                    depth = Math.max(depth, st.size());
                } else {
                    char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                    char top = st.pop();
                    if (top != want) { ok = false; break; }
                }
            }
            out.append(ok && st.isEmpty() ? "YES " + depth : "NO").append('\n');
        }
        System.out.print(out);
    }
}
