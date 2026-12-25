import java.io.*;
import java.util.*;

public class Main {
    // Return the text that is left; the removed count is the difference of the lengths.
    static String cleanNote(String s) {
        int n = s.length();
        boolean[] drop = new boolean[n];
        int[] waiting = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                waiting[top++] = i;  // viz: open
            } else if (ch == ')') {
                if (top > 0) {
                    top--;  // viz: pair
                } else {
                    drop[i] = true;  // viz: drop
                }
            }
        }
        for (int k = 0; k < top; k++) drop[waiting[k]] = true;  // viz: left
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < n; i++)
            if (!drop[i]) text.append(s.charAt(i));
        return text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String text = cleanNote(s);
        System.out.println(s.length() - text.length());
        System.out.println(text.isEmpty() ? "-" : text);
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
