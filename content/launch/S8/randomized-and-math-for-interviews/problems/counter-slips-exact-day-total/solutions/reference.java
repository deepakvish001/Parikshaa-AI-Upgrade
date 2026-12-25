import java.io.*;
import java.util.*;

public class Main {
    // Each amount is text like "48.75". Return the total in the same form.
    static String dayTotal(String[] amounts) {
        int width = 0;
        for (String a : amounts) width = Math.max(width, a.length() - 1);
        int[] column = new int[width];
        for (String amount : amounts) {
            int place = 0;
            for (int i = amount.length() - 1; i >= 0; i--) {
                if (amount.charAt(i) == '.') continue;
                column[place++] += amount.charAt(i) - '0';
            }
        }
        StringBuilder out = new StringBuilder();
        int carry = 0;
        for (int place = 0; place < width || carry > 0; place++) {
            int value = carry + (place < width ? column[place] : 0);
            out.append((char) ('0' + value % 10));
            carry = value / 10;  // viz: column
        }
        while (out.length() > 3 && out.charAt(out.length() - 1) == '0') out.setLength(out.length() - 1);
        out.reverse();
        out.insert(out.length() - 2, '.');
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] amounts = new String[n];
        for (int i = 0; i < n; i++) amounts[i] = in.next();
        System.out.println(dayTotal(amounts));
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
