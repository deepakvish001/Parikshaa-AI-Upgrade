import java.io.*;
import java.util.*;

public class Main {
    static boolean digit(char[] s, int p) {
        return p < s.length && s[p] >= '0' && s[p] <= '9';
    }

    static String hideNumbers(String message, int k) {
        char[] s = message.toCharArray();
        int n = s.length, i = 0;
        while (i < n) {
            if (!digit(s, i)) {
                i++;
                continue;
            }
            int end = i, digits = 1;
            while (true) {
                if (digit(s, end + 1)) end += 1;
                else if (end + 1 < n && (s[end + 1] == '-' || s[end + 1] == '.') && digit(s, end + 2)) end += 2;
                else break;
                digits++;
            }
            if (digits >= k) {
                int left = digits - 2;
                for (int p = i; p <= end && left > 0; p++)
                    if (digit(s, p)) {
                        s[p] = '*';
                        left--;
                    }
            }
            i = end + 1;  // viz: block
        }
        return new String(s);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String message = in.next();
        System.out.println(hideNumbers(message, k));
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
