import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String alphabet = br.readLine().trim();
        int n = Integer.parseInt(br.readLine().trim());
        // rank[c] = the place of letter c in the new alphabet, worked out once.
        int[] rank = new int[26];
        for (int i = 0; i < 26; i++) rank[alphabet.charAt(i) - 'a'] = i;
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = br.readLine().trim();   // viz: read
        }
        // The first different letter decides by rank; if 1 word is a prefix of the other, the shorter
        // goes first. Each return is a comparison, never a subtraction, and equal words give 0.
        Arrays.sort(words, (a, b) -> {
            int m = Math.min(a.length(), b.length());
            for (int i = 0; i < m; i++) {
                char x = a.charAt(i), y = b.charAt(i);
                if (x != y) return Integer.compare(rank[x - 'a'], rank[y - 'a']);
            }
            return Integer.compare(a.length(), b.length());
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (String w : words) {
            out.append(w).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
