import java.io.*;
import java.util.*;

public class Main {
    static String solve(int[] c) {
        // TODO: c[0..25] are the counts of the letters a..z. Return a palindrome that uses
        // exactly these letters, or "-1" if there is none.
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] c = new int[26];
            for (int i = 0; i < 26; i++) c[i] = in.nextInt();
            out.append(solve(c)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
