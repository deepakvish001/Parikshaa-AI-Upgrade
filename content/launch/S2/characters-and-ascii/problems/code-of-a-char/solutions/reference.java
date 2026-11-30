import java.io.*;
import java.util.*;

public class Main {
    // Every character is stored as a number: its ASCII code.
    static int codeOf(char c) {
        return (int) c;
    }

    // 1 for 'a' or 'A', up to 26 for 'z' or 'Z'. 0 means c is not a letter.
    static int alphabetPosition(char c) {
        if (c >= 'a' && c <= 'z') return c - 'a' + 1;
        if (c >= 'A' && c <= 'Z') return c - 'A' + 1;
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            char c = in.next().charAt(0);
            int code = codeOf(c);
            int pos = alphabetPosition(c);
            String shown = pos > 0 ? String.valueOf(pos) : "-";
            out.append(code).append(' ').append(shown);  // viz: show
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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
