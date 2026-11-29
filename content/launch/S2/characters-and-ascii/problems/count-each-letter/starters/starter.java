import java.io.*;
import java.util.*;

public class Main {
    // Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
    static int[] countLetters(String s) {
        int[] cnt = new int[26];
        // TODO: your code here
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] cnt = countLetters(s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < 26; i++) {
            if (cnt[i] > 0) {
                out.append((char) ('a' + i)).append(' ').append(cnt[i]).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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
