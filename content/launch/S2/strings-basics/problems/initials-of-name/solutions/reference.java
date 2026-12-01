import java.io.*;
import java.util.*;

public class Main {
    // A small letter moves up by the same gap as 'a' to 'A'; anything else stays.
    static char toUpper(char ch) {
        if (ch >= 'a' && ch <= 'z') return (char) (ch - 'a' + 'A');
        return ch;
    }

    // A word starts at a letter that is at index 0 or has a space just before it.
    static String initialsOf(String name) {
        StringBuilder r = new StringBuilder();
        int n = name.length();
        for (int i = 0; i < n; i++) {
            if (name.charAt(i) != ' ' && (i == 0 || name.charAt(i - 1) == ' ')) {
                char ch = toUpper(name.charAt(i));
                if (r.length() > 0) r.append('.');
                r.append(ch);  // viz: initial
            }
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String name = in.nextLine();
            String answer = initialsOf(name);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
