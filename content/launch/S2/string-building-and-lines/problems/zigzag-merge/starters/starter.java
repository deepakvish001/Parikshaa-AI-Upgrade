import java.io.*;
import java.util.*;

public class Main {
    // Return a[0] b[0] a[1] b[1] ... as long as both words have a letter at that index,
    // then add the rest of the longer word. Example: zigzagMerge("riya", "aman") is "raimyaan".
    // Build the answer in a StringBuilder (String += copies the whole string each time).
    static String zigzagMerge(String a, String b) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            out.append(zigzagMerge(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() and in.next(), which returns the next word.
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
