import java.io.*;
import java.util.*;

public class Main {
    // Only these 8 symbols count as special; - _ . do not.
    static boolean isSpecial(char ch) {
        String specials = "!@#$%^&*";
        for (int i = 0; i < specials.length(); i++) {
            if (specials.charAt(i) == ch) return true;
        }
        return false;
    }

    static String checkPassword(String p) {
        int n = p.length();
        boolean hasUpper = false, hasLower = false, hasDigit = false, hasSpecial = false;
        for (int i = 0; i < n; i++) {
            char ch = p.charAt(i);
            if (ch >= 'A' && ch <= 'Z') hasUpper = true;
            else if (ch >= 'a' && ch <= 'z') hasLower = true;
            else if (ch >= '0' && ch <= '9') hasDigit = true;
            else if (isSpecial(ch)) hasSpecial = true;
        }
        // The rules are checked in the fixed order, and the first one that fails is the answer.
        if (n < 8) return "SHORT";  // viz: flags
        if (!hasUpper) return "NO_UPPER";
        if (!hasLower) return "NO_LOWER";
        if (!hasDigit) return "NO_DIGIT";
        if (!hasSpecial) return "NO_SPECIAL";
        return "STRONG";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String p = in.next();
            String answer = checkPassword(p);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
