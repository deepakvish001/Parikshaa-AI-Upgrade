import java.io.*;
import java.util.*;

public class Main {
    static boolean couldBeTyped(String word, String typed) {
        int i = 0;
        for (int j = 0; j < typed.length(); j++) {
            if (i < word.length() && typed.charAt(j) == word.charAt(i)) {
                i++;  // viz: take
            } else if (j == 0 || typed.charAt(j) != typed.charAt(j - 1)) {
                return false;
            }
        }
        return i == word.length();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String word = in.next();
        String typed = in.next();
        System.out.println(couldBeTyped(word, typed) ? "YES" : "NO");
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
