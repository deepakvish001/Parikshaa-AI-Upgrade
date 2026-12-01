import java.io.*;
import java.util.*;

public class Main {
    static boolean isPlainInt32(String tok) {
        // TODO: return true if tok is a valid 32-bit signed integer written plainly.
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(isPlainInt32(in.next()) ? "YES" : "NO").append('\n');
        System.out.print(out);
    }
}

// Reads tokens fast. You call in.next() for a token and in.nextInt() for a number.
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
