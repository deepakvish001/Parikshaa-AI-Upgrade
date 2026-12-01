import java.io.*;
import java.util.*;

public class Main {
    // Is s[a..b] a mirror word? (empty when a > b: yes)
    static boolean isMirror(String s, int a, int b) {
        while (a < b) {
            if (s.charAt(a) != s.charAt(b)) return false;
            a++;
            b--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        // 1 word per line; a blank line is the empty word (so read lines, not tokens)
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            String line = br.readLine();
            words[i] = line == null ? "" : line.trim();
        }
        HashMap<String, Long> count = new HashMap<>(4 * n + 4);
        for (String w : words) count.merge(w, 1L, Long::sum);
        long total = 0;
        for (int i = 0; i < n; i++) {
            String w = words[i];
            int L = w.length();
            String back = new StringBuilder(w).reverse().toString();
            // w on the LEFT: w = x + rest with rest a mirror word; the partner on the right is reverse(x)
            for (int k = 0; k <= L; k++) {
                if (isMirror(w, k, L - 1)) {
                    Long c = count.get(back.substring(L - k));
                    if (c != null) {
                        total += c;   // viz: right
                    }
                }
            }
            // w on the RIGHT, partner strictly shorter: w = head + y with head a mirror word (not empty);
            // the partner on the left is reverse(y)
            for (int m = 1; m <= L; m++) {
                if (isMirror(w, 0, m - 1)) {
                    Long c = count.get(back.substring(0, L - m));
                    if (c != null) {
                        total += c;   // viz: left
                    }
                }
            }
            if (w.equals(back)) {
                total -= 1;   // viz: self
            }
        }
        System.out.println(total);
    }
}
