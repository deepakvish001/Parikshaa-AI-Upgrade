import java.io.*;
import java.util.*;

// Mistake: writes the left half again on the right instead of its reverse: "ab" + "c" + "ab".
// The letter counts are right, but with 2 or more different letters in the half it is not a palindrome.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] c = new int[26];
            for (int i = 0; i < 26; i++) c[i] = in.nextInt();
            int odds = 0, oddLetter = -1;
            for (int i = 0; i < 26; i++)
                if (c[i] % 2 == 1) { odds++; oddLetter = i; }
            if (odds > 1) {
                out.append("-1\n");
                continue;
            }
            StringBuilder left = new StringBuilder();
            for (int i = 0; i < 26; i++)
                for (int j = 0; j < c[i] / 2; j++) left.append((char) ('a' + i));
            String mid = oddLetter >= 0 ? String.valueOf((char) ('a' + oddLetter)) : "";
            out.append(left).append(mid).append(left).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
