import java.io.*;
import java.util.*;

public class Main {
    static int[] zArray(char[] s) {
        int len = s.length;
        int[] z = new int[len];
        for (int i = 1, left = 0, right = 0; i < len; i++) {
            if (i < right) z[i] = Math.min(right - i, z[i - left]);
            while (i + z[i] < len && s[z[i]] == s[i + z[i]]) z[i]++;
            if (i + z[i] > right) {
                left = i;
                right = i + z[i];
            }
        }
        return z;
    }

    // returns {count, first position or -1}
    static int[] nearMatches(String text, String word) {
        int n = text.length(), m = word.length();
        int[] ahead = zArray((word + "#" + text).toCharArray());
        String backText = new StringBuilder(text).reverse().toString();
        String backWord = new StringBuilder(word).reverse().toString();
        int[] behind = zArray((backWord + "#" + backText).toCharArray());
        int found = 0, first = -1;
        for (int i = 0; i + m <= n; i++) {
            int front = ahead[m + 1 + i];
            int back = behind[m + 1 + n - m - i];
            boolean fits = front + back >= m - 1;
            found += fits ? 1 : 0;  // viz: at
            if (fits && first < 0) first = i + 1;
        }
        return new int[] {found, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.next();
        String word = in.next();
        int[] answer = nearMatches(text, word);
        System.out.println(answer[0] + " " + answer[1]);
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
