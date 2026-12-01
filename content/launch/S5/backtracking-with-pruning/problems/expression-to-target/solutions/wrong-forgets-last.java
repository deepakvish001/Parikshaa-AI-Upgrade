import java.io.*;
import java.util.*;

public class Main {
    // done: the sum of the finished numbers; last: the number being written, with its sign.
    static void build(int i, long done, long last, String s, long T, long[] rest, long[] pow10,
                      StringBuilder expr, List<String> found) {
        int n = s.length();
        // Base case: every digit is used, so last is finished too.
        if (i == n) {
            // BUG: checks only the finished numbers and forgets last, the final number.
            long value = done;
            if (value == T) found.add(expr.toString());
            return;
        }
        // Bound: whatever comes next changes done by at most |last| * 10^(n - i) + rest[i].
        if (Math.abs(T - done) > Math.abs(last) * pow10[n - i] + rest[i]) return;
        int d = s.charAt(i) - '0';
        int len = expr.length();
        // Choice 1, nothing: the digit joins last. Not after a lone 0 (no leading zeros).
        if (last != 0) {
            expr.append(s.charAt(i));
            build(i + 1, done, last > 0 ? last * 10 + d : last * 10 - d, s, T, rest, pow10, expr, found);
            expr.setLength(len);
        }
        // Choice 2, '+': last is finished, a new positive number starts.
        expr.append('+').append(s.charAt(i));
        build(i + 1, done + last, d, s, T, rest, pow10, expr, found);
        expr.setLength(len);
        // Choice 3, '-': last is finished, a new negative number starts.
        expr.append('-').append(s.charAt(i));
        build(i + 1, done + last, -d, s, T, rest, pow10, expr, found);
        expr.setLength(len);
    }

    static List<String> findExpressions(String s, long T) {
        int n = s.length();
        // rest[i] = the digits s[i..] read as one number; pow10[j] = 10^j.
        long[] rest = new long[n + 1];
        long[] pow10 = new long[n + 1];
        pow10[0] = 1;
        for (int j = 1; j <= n; j++) pow10[j] = pow10[j - 1] * 10;
        for (int i = n - 1; i >= 0; i--) rest[i] = (s.charAt(i) - '0') * pow10[n - 1 - i] + rest[i + 1];
        List<String> found = new ArrayList<>();
        StringBuilder expr = new StringBuilder();
        expr.append(s.charAt(0));
        build(1, 0, s.charAt(0) - '0', s, T, rest, pow10, expr, found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            long T = in.nextLong();
            List<String> found = findExpressions(s, T);
            for (String e : found) out.append(e).append('\n');
            out.append(found.size()).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
