import java.io.*;
import java.util.*;

public class Main {
    static boolean fitsSlip(String text, String pattern) {
        int m = pattern.length();
        boolean[] prev = new boolean[m + 1];
        prev[0] = true;
        for (int j = 2; j <= m; j++) prev[j] = pattern.charAt(j - 1) == '*' && prev[j - 2];
        for (int i = 0; i < text.length(); i++) {
            char letter = text.charAt(i);
            boolean[] cur = new boolean[m + 1];
            for (int j = 1; j <= m; j++) {
                char sign = pattern.charAt(j - 1);
                if (sign == '*') {
                    char before = pattern.charAt(j - 2);
                    cur[j] = cur[j - 2] || (prev[j] && (before == '.' || before == letter));
                } else {
                    cur[j] = prev[j - 1] && (sign == '.' || sign == letter);
                }
            }
            prev = cur;  // viz: row
        }
        return prev[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.next();
        String pattern = in.next();
        System.out.println(fitsSlip(text, pattern) ? "YES" : "NO");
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
