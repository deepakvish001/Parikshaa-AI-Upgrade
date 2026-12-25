import java.io.*;
import java.util.*;

public class Main {
    static final class Group {
        final List<Integer> parts = new ArrayList<>();  // a letter is stored as minus its code
        long size = 0;
        long repeat = 1;
    }

    // Returns the k-th letter of the expanded code, or '-'.
    static char kthBook(String code, long k) {
        // TODO: your code here
        return '-';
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
