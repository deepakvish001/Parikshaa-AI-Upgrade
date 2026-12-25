import java.io.*;
import java.util.*;

public class Main {
    static String hidden;
    static int limit, asked;

    static boolean ask(int i, int j) {
        if (++asked > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return hidden.charAt(i - 1) == hidden.charAt(j - 1);
    }

    // Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
    static int majorityBox(int n, int q) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        limit = in.nextInt();
        hidden = in.next();
        System.out.println(majorityBox(n, limit));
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
