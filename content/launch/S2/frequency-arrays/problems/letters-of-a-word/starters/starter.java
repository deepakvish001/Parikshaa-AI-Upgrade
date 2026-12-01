import java.io.*;
import java.util.*;

public class Main {
    // Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
    static int[] countLetters(String word) {
        int[] cnt = new int[26];
        // TODO: your code here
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
