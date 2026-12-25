import java.io.*;
import java.util.*;

public class Main {
    static boolean isLetter(char c) { return c >= 'a' && c <= 'z'; }

    // returns the code, or null when there is none
    static String commonWord(String p, String q) {
        int n = p.length(), m = q.length(), w = m + 1, size = 0;
        final int big = 1000000000;
        int[] f = new int[(n + 1) * w];
        for (int i = n; i >= 0; i--) {
            char a = i < n ? p.charAt(i) : 0;
            for (int j = m; j >= 0; j--) {
                char b = j < m ? q.charAt(j) : 0;
                int k = i * w + j;
                int best = (i == n && j == m) ? 0 : big;
                if (a == '*') {
                    best = Math.min(best, f[k + w]);
                    if (b != 0 && b != '*') best = Math.min(best, f[k + 1] + 1);
                }
                if (b == '*') {
                    best = Math.min(best, f[k + 1]);
                    if (a != 0 && a != '*') best = Math.min(best, f[k + w] + 1);
                }
                if (a != 0 && b != 0 && a != '*' && b != '*' && (a == b || a == '?' || b == '?'))
                    best = Math.min(best, f[k + w + 1] + 1);
                f[k] = best;
            }
        }
        if (f[0] >= big) return null;
        StringBuilder word = new StringBuilder();
        int[] here = new int[f.length], ahead = new int[2 * f.length];
        boolean[] seen = new boolean[f.length];
        seen[0] = true;
        int count = 1;
        for (int left = f[0]; left > 0; left--) {
            char letter = '{';
            int found = 0;
            for (int t = 0; t < count; t++) {
                int k = here[t], i = k / w, j = k % w;
                char a = i < n ? p.charAt(i) : 0, b = j < m ? q.charAt(j) : 0;
                if (a == '*' && f[k + w] == left && !seen[k + w]) { seen[k + w] = true; here[count++] = k + w; }
                if (b == '*' && f[k + 1] == left && !seen[k + 1]) { seen[k + 1] = true; here[count++] = k + 1; }
                if (a == 0 || b == 0 || (a == '*' && b == '*')) continue;
                if (isLetter(a) && isLetter(b) && a != b) continue;
                char x = isLetter(a) ? a : isLetter(b) ? b : 'a';
                int nxt = k + (a != '*' ? w : 0) + (b != '*' ? 1 : 0);
                if (f[nxt] != left - 1) continue;
                if (x < letter) { letter = x; found = 0; }
                if (x == letter) ahead[found++] = nxt;
            }
            word.append(letter);
            count = 0;
            for (int t = 0; t < found; t++)
                if (!seen[ahead[t]]) { seen[ahead[t]] = true; here[count++] = ahead[t]; }
            size = word.length();  // viz: letter
        }
        return word.substring(0, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String q = in.next();
        String word = commonWord(p, q);
        if (word == null) System.out.println(-1);
        else {
            System.out.println(word.length());
            if (!word.isEmpty()) System.out.println(word);
        }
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
