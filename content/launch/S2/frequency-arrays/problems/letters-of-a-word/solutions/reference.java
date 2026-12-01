import java.io.*;
import java.util.*;

public class Main {
    // 26 boxes: box 0 is 'a', box 25 is 'z'. A letter's box is the letter minus 'a'.
    static int[] countLetters(String word) {
        int[] cnt = new int[26];
        for (int i = 0; i < word.length(); i++) {
            char ch = word.charAt(i);
            int k = ch - 'a';
            cnt[k]++;  // viz: add
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String word = in.next();
        int[] cnt = countLetters(word);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < 26; k++) {
            if (cnt[k] > 0) out.append((char) ('a' + k)).append(' ').append(cnt[k]).append('\n');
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
