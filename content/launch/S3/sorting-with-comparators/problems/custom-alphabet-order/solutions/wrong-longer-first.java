import java.io.*;
import java.util.*;

public class Main {
    // Bug: when 1 word is a prefix of the other, it puts the LONGER word first ("ab" before "a").
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String alphabet = br.readLine().trim();
        int n = Integer.parseInt(br.readLine().trim());
        int[] rank = new int[26];
        for (int i = 0; i < 26; i++) rank[alphabet.charAt(i) - 'a'] = i;
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = br.readLine().trim();
        Arrays.sort(words, (a, b) -> {
            int m = Math.min(a.length(), b.length());
            for (int i = 0; i < m; i++)
                if (a.charAt(i) != b.charAt(i)) return Integer.compare(rank[a.charAt(i) - 'a'], rank[b.charAt(i) - 'a']);
            return Integer.compare(b.length(), a.length());
        });
        StringBuilder out = new StringBuilder();
        for (String w : words) out.append(w).append('\n');
        System.out.print(out);
    }
}
