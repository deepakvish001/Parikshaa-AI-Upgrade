import java.io.*;
import java.util.*;

// Wrong: when decoding, a letter with no digits after it keeps count 0, so it is written zero times
// and "a3bc2" becomes "aaacc". Encoding is correct.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String op = in.next();
            String s = in.next();
            int i = 0;
            if (op.equals("E")) {
                while (i < s.length()) {
                    int j = i;
                    while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
                    out.append(s.charAt(i));
                    if (j - i > 1) out.append(j - i);
                    i = j;
                }
            } else {
                while (i < s.length()) {
                    char letter = s.charAt(i++);
                    int num = 0;
                    while (i < s.length() && Character.isDigit(s.charAt(i))) num = num * 10 + (s.charAt(i++) - '0');
                    for (int r = 0; r < num; r++) out.append(letter);
                }
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
