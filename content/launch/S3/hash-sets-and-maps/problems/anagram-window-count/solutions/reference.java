import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String s = br.readLine().trim();
        String p = br.readLine().trim();
        int n = s.length(), m = p.length();
        // 26 lowercase letters: an int[26] is a perfect hash map from letter to count.
        int[] need = new int[26], have = new int[26];
        for (int i = 0; i < m; i++) need[p.charAt(i) - 'a']++;
        int match = 0;   // letters whose count in the window equals their count in p
        for (int x = 0; x < 26; x++)
            if (need[x] == 0) match++;
        long count = 0;
        int first = -1;
        for (int r = 0; r < n; r++) {
            int c = s.charAt(r) - 'a';
            if (have[c] == need[c]) match--;
            have[c]++;
            if (have[c] == need[c]) match++;   // viz: add
            if (r >= m) {
                int d = s.charAt(r - m) - 'a';   // the letter that leaves the window
                if (have[d] == need[d]) match--;
                have[d]--;
                if (have[d] == need[d]) match++;   // viz: drop
            }
            if (r >= m - 1 && match == 26) {
                count++;
                if (first == -1) first = r - m + 2;   // viz: hit
            }
        }
        System.out.println(count + " " + first);
    }
}
