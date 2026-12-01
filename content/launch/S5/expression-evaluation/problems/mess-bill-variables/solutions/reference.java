import java.io.*;
import java.util.*;

public class Main {
    // * binds tighter than + and -; operators of one level go left to right.
    static int precOf(char op) { return op == '*' ? 2 : 1; }

    static long[] nums = new long[200005];
    static char[] ops = new char[200005];
    static int nTop, oTop;

    static void applyTop() {
        // Pop one operator and its two values (right first), push the result.
        char op = ops[--oTop];
        long b = nums[--nTop];
        long a = nums[--nTop];
        long val;
        if (op == '+') val = a + b;
        else if (op == '-') val = a - b;
        else val = a * b;
        nums[nTop++] = val;  // viz: reduce
    }

    static long runLine(String line, HashMap<String, Long> table) {
        int eq = line.indexOf('=');
        String name = line.substring(0, eq);
        String s = line.substring(eq + 1);
        nTop = 0;
        oTop = 0;
        int i = 0, n = s.length();
        while (i < n) {
            char c = s.charAt(i);
            if (Character.isLetterOrDigit(c)) {
                // Read the whole token: every digit of a number, every letter of a name.
                int j = i;
                while (j < n && Character.isLetterOrDigit(s.charAt(j))) j++;
                String tok = s.substring(i, j);
                nums[nTop++] = (c >= '0' && c <= '9') ? Long.parseLong(tok) : table.get(tok);
                i = j;
                continue;
            }
            if (c == '(') {
                ops[oTop++] = c;
            } else if (c == ')') {
                while (ops[oTop - 1] != '(') applyTop();
                oTop--;
            } else {
                // Finish every waiting operator of the same or higher level first (left to right).
                while (oTop > 0 && ops[oTop - 1] != '(' && precOf(ops[oTop - 1]) >= precOf(c)) applyTop();
                ops[oTop++] = c;
            }
            i++;
        }
        while (oTop > 0) applyTop();
        long value = nums[nTop - 1];
        // Store only after the whole right side is done: x=x+1 uses the old x.
        table.put(name, value);  // viz: assign
        return value;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        HashMap<String, Long> table = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < m; q++) {
            out.append(runLine(in.next(), table)).append('\n');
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
