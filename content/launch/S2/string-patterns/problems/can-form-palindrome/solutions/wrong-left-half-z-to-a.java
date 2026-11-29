import java.io.*;
import java.util.*;

public class Main {
    // Wrong: builds the left half from z down to a. The result is a palindrome with the right
    // letters, but the BIGGEST one, not the smallest: "bbaa" gives baab instead of abba.
    static String smallestPalindrome(String w) {
        int[] cnt = new int[26];
        for (char ch : w.toCharArray()) cnt[ch - 'a']++;
        int odd = 0;
        for (int c = 0; c < 26; c++) if (cnt[c] % 2 == 1) odd++;
        if (odd > 1) return "";
        StringBuilder left = new StringBuilder();
        String mid = "";
        for (int c = 25; c >= 0; c--) {
            if (cnt[c] % 2 == 1) mid = String.valueOf((char) ('a' + c));
            for (int k = 0; k < cnt[c] / 2; k++) left.append((char) ('a' + c));
        }
        return left + mid + new StringBuilder(left).reverse();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String p = smallestPalindrome(br.readLine().trim());
            out.append(p.isEmpty() ? "NO" : "YES " + p).append('\n');
        }
        System.out.print(out);
    }
}
