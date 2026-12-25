import java.io.*;
import java.util.*;

public class Main {
    static String smallestPart(String text, String word) {
        int n = text.length(), m = word.length();
        int start = -1, len = n + 1;
        int i = 0;
        while (i < n) {
            int j = 0;
            while (i < n) {
                if (text.charAt(i) == word.charAt(j)) {
                    if (++j == m) break;
                }
                i++;
            }
            if (j < m) break;
            int end = i;  // viz: found
            j = m - 1;
            while (true) {
                if (text.charAt(i) == word.charAt(j)) {
                    if (--j < 0) break;
                }
                i--;
            }
            if (end - i + 1 < len) {  // viz: tight
                start = i;
                len = end - i + 1;
            }
            i++;
        }
        return start < 0 ? "-" : text.substring(start, start + len);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.next();
        String word = in.next();
        System.out.println(smallestPart(text, word));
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
