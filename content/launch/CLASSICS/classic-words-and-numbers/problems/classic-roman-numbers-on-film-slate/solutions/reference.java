import java.io.*;
import java.util.*;

public class Main {
    static int worth(char letter) {
        switch (letter) {
            case 'I': return 1;
            case 'V': return 5;
            case 'X': return 10;
            case 'L': return 50;
            case 'C': return 100;
            case 'D': return 500;
            default: return 1000;
        }
    }

    // A number becomes a numeral and a numeral becomes a number, returned as a string.
    static String convert(String token) {
        if (Character.isDigit(token.charAt(0))) {
            int left = Integer.parseInt(token);
            int[] value = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};
            String[] letters = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"};
            StringBuilder out = new StringBuilder();
            for (int k = 0; k < 13; k++) {
                while (left >= value[k]) {
                    out.append(letters[k]);  // viz: write
                    left -= value[k];
                }
            }
            return out.toString();
        }
        int total = 0;
        for (int i = 0; i < token.length(); i++) {
            if (i + 1 < token.length() && worth(token.charAt(i)) < worth(token.charAt(i + 1))) {
                total -= worth(token.charAt(i));  // viz: minus
            } else {
                total += worth(token.charAt(i));  // viz: plus
            }
        }
        return Integer.toString(total);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (q-- > 0) all.append(convert(in.next())).append('\n');
        System.out.print(all);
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
