import java.io.*;
import java.util.*;

public class Main {

    // north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours.
    static long cheapestAwnings(int p, int q, int[] nr, int[] nb, int[] sr, int[] sb, int[] a, int[] b, int[] c) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
