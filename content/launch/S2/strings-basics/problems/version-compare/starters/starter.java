import java.io.*;
import java.util.*;

public class Main {
    // Return 1 if version a is newer, -1 if version b is newer, 0 if they are the same.
    // Compare part by part as numbers; a missing part counts as 0.
    static int compareVersions(String a, String b) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            int c = compareVersions(a, b);
            out.append(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME").append('\n');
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
