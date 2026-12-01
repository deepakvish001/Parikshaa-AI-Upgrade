import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest p such that p divides s.length() and s is its first p characters
    // written again and again (for example "abab" -> 2, "abc" -> 3).
    static int smallestBlock(String s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            out.append(smallestBlock(s)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
