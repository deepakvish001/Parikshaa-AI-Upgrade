import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares tag names with != instead of equals. Each name is a new String made by
    // substring, so two equal names are still different objects, != is true, and every
    // closing tag is reported as a mistake.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int m = Integer.parseInt(br.readLine().trim());
            StringTokenizer tk = new StringTokenizer(br.readLine());
            Deque<String> st = new ArrayDeque<>();
            int depth = 0;
            String ans = null;
            for (int k = 0; k < m; k++) {
                String tok = tk.nextToken();
                if (ans != null) continue;
                if (tok.charAt(1) != '/') {
                    st.push(tok.substring(1, tok.length() - 1));
                    depth = Math.max(depth, st.size());
                } else {
                    String name = tok.substring(2, tok.length() - 1);
                    if (st.isEmpty() || st.peek() != name) ans = "BAD " + (k + 1);
                    else st.pop();
                }
            }
            if (ans == null) ans = st.isEmpty() ? "OK " + depth : "BAD " + (m + 1);
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
