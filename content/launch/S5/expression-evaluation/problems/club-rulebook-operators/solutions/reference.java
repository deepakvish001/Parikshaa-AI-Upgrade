import java.io.*;
import java.util.*;

public class Main {
    static char[] ops = new char[200005];
    static int oTop;

    static void moveTop(StringBuilder out) {
        // The operator on top is complete: send it to the output.
        char top = ops[--oTop];
        out.append(top);  // viz: emit
    }

    // Shunting-yard with a table: prec[c] is the level of c, right[c] is true if c groups right to left.
    static String toPostfix(String s, int[] prec, boolean[] right) {
        StringBuilder out = new StringBuilder(s.length());
        oTop = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= 'a' && c <= 'z') {
                out.append(c);
            } else if (c == '(') {
                ops[oTop++] = c;
            } else if (c == ')') {
                while (ops[oTop - 1] != '(') moveTop(out);
                oTop--;
            } else {
                int p = prec[c];
                // Pop while the top is stronger, or equally strong and c groups left to right.
                while (oTop > 0 && ops[oTop - 1] != '(' &&
                       (prec[ops[oTop - 1]] > p || (prec[ops[oTop - 1]] == p && !right[c])))
                    moveTop(out);
                ops[oTop++] = c;
            }
        }
        while (oTop > 0) moveTop(out);
        String result = out.toString();  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] prec = new int[128];
        boolean[] right = new boolean[128];
        for (int i = 0; i < k; i++) {
            char c = in.next().charAt(0);
            prec[c] = in.nextInt();
            right[c] = in.next().equals("R");
        }
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            out.append(toPostfix(in.next(), prec, right)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt() / in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    // The rest of the current line (after the last token read), or the next whole line.
    String nextLine() throws IOException {
        if (st != null && st.hasMoreTokens()) {
            StringBuilder sb = new StringBuilder(st.nextToken());
            while (st.hasMoreTokens()) sb.append(' ').append(st.nextToken());
            return sb.toString();
        }
        st = null;
        return br.readLine();
    }
}
