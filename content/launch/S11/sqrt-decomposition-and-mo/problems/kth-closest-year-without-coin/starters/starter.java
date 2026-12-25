import java.io.*;
import java.util.*;

public class Main {
    static final int S = 224;


    // Event i is (type[i], a[i], b[i]); b[i] is 0 for types 1 and 2. Return the answers of type 3.
    static List<Integer> closestGaps(int m, int[] years, int[] type, int[] a, int[] b) {
        // TODO: your code here
        return new ArrayList<>();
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
