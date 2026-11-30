import java.io.*;
import java.util.*;

public class Main {
    // 26 boxes: box 0 for 'a', box 25 for 'z'. The letter itself tells the box.
    static int[] countLetters(String s) {
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            int idx = c - 'a';
            cnt[idx]++;  // viz: count
        }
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
