import java.io.*;
import java.util.*;

public class Main {
    // Adds two numbers given as digit strings (no leading zeros). Up to 30 digits: too big for long.
    // (java.math.BigInteger would also work.)
    static String addStrings(String a, String b) {
        StringBuilder r = new StringBuilder();
        int i = a.length() - 1, j = b.length() - 1, carry = 0;
        while (i >= 0 || j >= 0 || carry > 0) {
            int d = carry;
            if (i >= 0) d += a.charAt(i--) - '0';
            if (j >= 0) d += b.charAt(j--) - '0';
            r.append((char) ('0' + d % 10));
            carry = d / 10;
        }
        return r.reverse().toString();
    }

    // a and b are the last two numbers; the next one is forced: it must be a + b.
    static boolean follows(String a, String b, int pos, String s, List<String> parts) {
        String c = addStrings(a, b);
        if (!s.startsWith(c, pos)) return false;  // viz: fail
        parts.add(c);  // viz: next
        if (pos + c.length() == s.length()) return true;
        if (follows(b, c, pos + c.length(), s, parts)) return true;
        parts.remove(parts.size() - 1);
        return false;
    }

    // Returns the numbers of the first split in (length of first, length of second) order, or null.
    static List<String> findSplit(String s) {
        int n = s.length();
        for (int l1 = 1; l1 < n; l1++) {
            // No leading zeros: a longer first number than "0" can never start with 0.
            if (l1 > 1 && s.charAt(0) == '0') break;
            for (int l2 = 1; l2 < n - l1; l2++) {
                // Bound: the third number is at least as long as the longer of the first two.
                if (Math.max(l1, l2) > n - l1 - l2) break;
                if (l2 > 1 && s.charAt(l1) == '0') break;
                List<String> parts = new ArrayList<>(List.of(s.substring(0, l1), s.substring(l1, l1 + l2)));  // viz: pair
                if (follows(parts.get(0), parts.get(1), l1 + l2, s, parts)) return parts;
            }
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            List<String> parts = findSplit(in.next());
            if (parts == null) out.append("NO\n");
            else out.append("YES\n").append(String.join("+", parts)).append('\n');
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
