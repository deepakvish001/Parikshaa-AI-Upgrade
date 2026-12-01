import java.io.*;
import java.util.*;

// Wrong: decides that a one-letter word is "too short" to be a palindrome, so a line whose only
// palindromes are single letters prints NONE.
public class Main {
    static boolean isPalindrome(String w) {
        if (w.length() < 2) return false;
        int i = 0, j = w.length() - 1;
        while (i < j) {
            if (w.charAt(i) != w.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringTokenizer words = new StringTokenizer(in.nextLine(), " ");
        String best = "";
        while (words.hasMoreTokens()) {
            String w = words.nextToken();
            if (isPalindrome(w) && w.length() > best.length()) best = w;
        }
        if (best.isEmpty()) System.out.println("NONE");
        else System.out.println(best + " " + best.length());
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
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
