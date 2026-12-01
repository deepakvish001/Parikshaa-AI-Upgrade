import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        int n = s.length();
        // isv[c - 'a'] is 1 for a, e, i, o, u and 0 for every other letter (y is not a vowel here).
        int[] isv = new int[26];
        for (char c : "aeiou".toCharArray()) isv[c - 'a'] = 1;
        // cnt = vowels in the current piece.
        int cnt = 0;
        for (int i = 0; i < k; i++) {
            cnt += isv[s.charAt(i) - 'a'];  // viz: build
        }
        // The first piece starts at position 1 (1-based).
        int best = cnt;
        int start = 1;  // viz: first
        // Slide: letter i comes in, letter i - k leaves (0-based). The piece now starts at i - k + 2.
        for (int i = k; i < n; i++) {
            cnt += isv[s.charAt(i) - 'a'] - isv[s.charAt(i - k) - 'a'];  // viz: slide
            if (cnt > best) {  // strictly more: on a tie the earlier start stays
                best = cnt;
                start = i - k + 2;  // viz: better
            }
        }
        System.out.println(best + " " + start);
    }
}

// Reads tokens fast. You call in.next() for a word, in.nextInt() / in.nextLong() for numbers.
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
