import java.io.*;
import java.util.*;

public class Main {
    static boolean isAnagram(String a, String b) {
        // Different lengths can never be anagrams.
        if (a.length() != b.length()) return false;
        // One box per letter: + for every letter of a, - for every letter of b.
        int[] cnt = new int[26];
        for (int i = 0; i < a.length(); i++) {
            int pos = a.charAt(i) - 'a';
            cnt[pos]++;  // viz: up
        }
        for (int i = 0; i < b.length(); i++) {
            int pos = b.charAt(i) - 'a';
            cnt[pos]--;  // viz: down
        }
        // Anagrams exactly when every box is back to 0.
        for (int k = 0; k < 26; k++) {
            if (cnt[k] != 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            out.append(isAnagram(a, b) ? "YES" : "NO").append('\n');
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
