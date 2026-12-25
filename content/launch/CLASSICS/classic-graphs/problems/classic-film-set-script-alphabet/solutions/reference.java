import java.io.*;
import java.util.*;

public class Main {
    // Return the letters in the order of the language, or "-1".
    static String scriptOrder(String[] words) {
        boolean[] seen = new boolean[26];
        boolean[] done = new boolean[26];
        boolean[][] before = new boolean[26][26];
        int[] waiting = new int[26];
        int total = 0;
        for (String word : words)
            for (int k = 0; k < word.length(); k++) {
                int c = word.charAt(k) - 'a';
                if (!seen[c]) {
                    seen[c] = true;
                    total++;
                }
            }
        for (int i = 1; i < words.length; i++) {
            String a = words[i - 1], b = words[i];
            int j = 0;
            while (j < a.length() && j < b.length() && a.charAt(j) == b.charAt(j)) j++;
            if (j < a.length() && j < b.length()) {
                int x = a.charAt(j) - 'a', y = b.charAt(j) - 'a';
                if (!before[x][y]) {
                    before[x][y] = true;  // viz: rule
                    waiting[y]++;
                }
            } else if (a.length() > b.length()) {
                return "-1";
            }
        }
        StringBuilder order = new StringBuilder();
        while (true) {
            int c = 0;
            while (c < 26 && (!seen[c] || done[c] || waiting[c] > 0)) c++;
            if (c == 26) break;
            done[c] = true;
            order.append((char) ('a' + c));  // viz: take
            for (int d = 0; d < 26; d++)
                if (before[c][d]) waiting[d]--;
        }
        return order.length() == total ? order.toString() : "-1";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(scriptOrder(words));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
