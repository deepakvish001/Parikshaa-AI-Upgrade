import java.io.*;
import java.util.*;

public class Main {
    // Return k copies of w with one '-' between two copies, and no '-' at the start or the end.
    // Example: repeatPattern("chai", 3) gives "chai-chai-chai".
    // Build it in a StringBuilder: String += in a loop copies the whole string each time.
    static String repeatPattern(String w, int k) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            int k = in.nextInt();
            out.append(repeatPattern(w, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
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
