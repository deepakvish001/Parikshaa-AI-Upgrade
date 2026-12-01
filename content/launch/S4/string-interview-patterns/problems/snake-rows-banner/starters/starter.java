import java.io.*;
import java.util.*;

public class Main {
    static String snake(int k, String s) {
        // TODO: write s in a snake over k rows (down, then up, then down ...), then read the rows
        // from top to bottom and return what you read.
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder res = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            String s = in.next();
            res.append(snake(k, s)).append('\n');
        }
        System.out.print(res);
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
}
