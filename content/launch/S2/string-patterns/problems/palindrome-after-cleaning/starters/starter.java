import java.io.*;
import java.util.*;

public class Main {
    // Return true if line reads the same both ways when you keep only letters and digits
    // and treat a capital and its small letter as equal. Spaces and punctuation are ignored.
    static boolean isCleanPalindrome(String line) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String line = in.nextLine();
            out.append(isCleanPalindrome(line) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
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
