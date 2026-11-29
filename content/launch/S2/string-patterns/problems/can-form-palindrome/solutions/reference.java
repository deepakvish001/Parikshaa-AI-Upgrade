import java.io.*;
import java.util.*;

public class Main {
    // Count the letters in 26 boxes. A palindrome pairs every letter with its mirror, so at
    // most one letter may have an odd count (it goes in the middle). If more are odd, return "".
    // The smallest palindrome puts the small letters first: the left half is a..z, each letter
    // cnt / 2 times, then the odd letter, then the left half reversed.
    static String smallestPalindrome(String w) {
        int[] cnt = new int[26];
        for (int i = 0; i < w.length(); i++) cnt[w.charAt(i) - 'a']++;
        int odd = 0;
        for (int c = 0; c < 26; c++) {
            if (cnt[c] % 2 == 1) odd++;
        }
        if (odd > 1) return "";
        StringBuilder left = new StringBuilder();
        String mid = "";
        for (int c = 0; c < 26; c++) {
            if (cnt[c] % 2 == 1) {
                mid = String.valueOf((char) ('a' + c));  // viz: middle
            }
            int half = cnt[c] / 2;
            if (half > 0) {
                for (int k = 0; k < half; k++) left.append((char) ('a' + c));  // viz: half
            }
        }
        String right = new StringBuilder(left).reverse().toString();
        return left + mid + right;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            String p = smallestPalindrome(w);
            String answer = p.isEmpty() ? "NO" : "YES " + p;
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
