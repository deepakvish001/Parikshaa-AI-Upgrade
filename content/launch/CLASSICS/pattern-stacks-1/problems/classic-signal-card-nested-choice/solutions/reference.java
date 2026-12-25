import java.io.*;
import java.util.*;

public class Main {
    // Return the single character that the rule gives.
    static char readCard(String rule) {
        char[] st = new char[rule.length()];
        int top = 0;
        for (int i = rule.length() - 1; i >= 0; i--) {
            char ch = rule.charAt(i);
            if (top > 0 && st[top - 1] == '?') {
                char yes = st[top - 2];
                char no = st[top - 4];
                top -= 4;
                st[top++] = ch == 'T' ? yes : no;  // viz: pick
            } else {
                st[top++] = ch;  // viz: push
            }
        }
        return st[top - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(readCard(in.next()));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
