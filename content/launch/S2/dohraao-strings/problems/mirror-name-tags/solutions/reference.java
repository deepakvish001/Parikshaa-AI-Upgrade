import java.io.*;
import java.util.*;

public class Main {
    static boolean[] good = new boolean[26];  // good[i] is true when letter 'A' + i looks the same in a mirror

    static boolean isPalindrome(String w) {
        int i = 0, j = w.length() - 1;
        while (i < j) {
            if (w.charAt(i) != w.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    static boolean allMirrorLetters(String w) {
        for (int i = 0; i < w.length(); i++)
            if (!good[w.charAt(i) - 'A']) return false;
        return true;
    }

    static String verdict(String w) {
        if (!isPalindrome(w)) return "NO";
        if (allMirrorLetters(w)) return "MIRROR";
        return "PALINDROME";
    }

    public static void main(String[] args) throws IOException {
        for (char c : "AHIMOTUVWXY".toCharArray()) good[c - 'A'] = true;
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            String answer = verdict(w);
            out.append(answer).append('\n');  // viz: tag
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
