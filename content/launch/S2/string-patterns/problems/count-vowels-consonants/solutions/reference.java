import java.io.*;
import java.util.*;

public class Main {
    // a, e, i, o, u, small or capital. 'y' is a consonant in this problem.
    static boolean isVowel(char c) {
        char lower = Character.toLowerCase(c);
        return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
    }

    static int countVowels(String w) {
        int v = 0;
        for (int i = 0; i < w.length(); i++) {
            if (isVowel(w.charAt(i))) {
                v++;  // viz: vowel
            }
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            int v = countVowels(w);
            out.append(v).append(' ').append(w.length() - v).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() for a number and in.next() for one word.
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
