import java.io.*;
import java.util.*;

public class Main {
    // Return "STRONG", or the first rule that fails, in this order:
    // "SHORT", "NO_UPPER", "NO_LOWER", "NO_DIGIT", "NO_SPECIAL".
    // Only the 8 symbols !@#$%^&* count as special.
    static String checkPassword(String p) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String p = in.next();
            out.append(checkPassword(p)).append('\n');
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
