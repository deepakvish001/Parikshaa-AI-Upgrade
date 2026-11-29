import java.io.*;
import java.util.*;

public class Main {
    // Return true if w reads the same from left to right and from right to left.
    static boolean isPalindrome(String w) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            out.append(isPalindrome(w) ? "YES" : "NO").append('\n');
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
