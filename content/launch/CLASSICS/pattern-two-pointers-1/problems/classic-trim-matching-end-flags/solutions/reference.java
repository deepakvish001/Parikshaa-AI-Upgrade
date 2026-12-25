import java.io.*;
import java.util.*;

public class Main {
    static int shortestRow(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j && s.charAt(i) == s.charAt(j)) {
            char c = s.charAt(i);
            while (i <= j && s.charAt(i) == c) {
                i++;  // viz: left
            }
            while (j >= i && s.charAt(j) == c) {
                j--;  // viz: right
            }
        }
        return j - i + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(shortestRow(in.next()));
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
