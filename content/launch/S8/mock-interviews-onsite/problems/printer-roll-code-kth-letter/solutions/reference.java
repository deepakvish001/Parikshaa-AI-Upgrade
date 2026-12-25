import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th printed letter, or '-'.
    static char kthLetter(String code, long k) {
        final long cap = 1000000000000000000L;
        int n = code.length();
        long[] body = new long[n], before = new long[n];
        int[] shut = new int[n], stack = new int[n];
        int top = 0;
        long cur = 0;
        for (int i = 0; i < n; i++) {
            char ch = code.charAt(i);
            if (ch == '[') {
                before[i] = cur;
                stack[top++] = i;
                cur = 0;
            } else if (ch == ']') {
                int start = stack[--top];
                int times = code.charAt(start - 1) - '0';
                body[start] = cur;
                shut[start] = i;
                cur = cur > (cap - before[start]) / times ? cap : before[start] + times * cur;
            } else if (Character.isLetter(ch)) {
                cur = Math.min(cap, cur + 1);
            }
        }
        if (k > cur) return '-';
        int i = 0;
        while (true) {
            char ch = code.charAt(i);  // viz: read
            if (Character.isDigit(ch)) {
                long len = body[i + 1];
                int times = ch - '0';
                if (len > (k - 1) / times) {
                    k = (k - 1) % len + 1;
                    i += 2;
                } else {
                    k -= times * len;
                    i = shut[i + 1] + 1;
                }
            } else if (k == 1) {
                return ch;
            } else {
                k--;
                i++;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String code = in.next();
        long k = in.nextLong();
        System.out.println(kthLetter(code, k));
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
