import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] c = new int[26];
            for (int i = 0; i < 26; i++) c[i] = in.nextInt();
            // A palindrome pairs position i with its mirror, so every letter is used in pairs,
            // except at most 1 letter that also takes the middle cell.
            int odds = 0, oddLetter = -1;
            for (int i = 0; i < 26; i++)
                if (c[i] % 2 == 1) { odds++; oddLetter = i; }
            if (odds > 1) {
                out.append("-1\n");  // viz: impossible
                continue;
            }
            StringBuilder left = new StringBuilder();
            for (int i = 0; i < 26; i++) {
                if (c[i] >= 2) {
                    // c[i] / 2 copies go to the left half; the mirror gets the same number.
                    for (int j = 0; j < c[i] / 2; j++) left.append((char) ('a' + i));  // viz: half
                }
            }
            String right = new StringBuilder(left).reverse().toString();
            String mid = oddLetter >= 0 ? String.valueOf((char) ('a' + oddLetter)) : "";
            out.append(left).append(mid).append(right).append('\n');  // viz: build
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
