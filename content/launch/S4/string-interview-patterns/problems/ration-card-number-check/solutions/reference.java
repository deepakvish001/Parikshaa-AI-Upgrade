import java.io.*;
import java.util.*;

public class Main {
    // Returns "" when tok is a valid 32-bit integer written plainly, else the reason it is not.
    static String whyNot(String tok) {
        boolean hasSign = tok.charAt(0) == '+' || tok.charAt(0) == '-';
        String digits = tok.substring(hasSign ? 1 : 0);
        if (digits.isEmpty()) return "no digit after the sign";
        for (int i = 0; i < digits.length(); i++) {
            char ch = digits.charAt(i);
            if (ch < '0' || ch > '9') return "a character that is not a digit";
        }
        if (digits.charAt(0) == '0' && (digits.length() > 1 || hasSign)) return "a leading zero or a signed zero";
        // At most 10 digits from here on, so Long.parseLong cannot overflow.
        if (digits.length() > 10) return "more than 10 digits";
        long value = Long.parseLong(digits);
        long limit = (tok.charAt(0) == '-') ? 2147483648L : 2147483647L;
        if (value > limit) return "outside the 32-bit range";
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String reason = whyNot(in.next());
            if (!reason.isEmpty()) {
                out.append("NO\n");  // viz: no
            } else {
                out.append("YES\n");  // viz: yes
            }
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
