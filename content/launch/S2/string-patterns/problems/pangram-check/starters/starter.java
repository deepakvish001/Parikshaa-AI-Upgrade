import java.io.*;
import java.util.*;

public class Main {
    // Return how many of the 26 letters a to z do NOT appear in line.
    // A capital and its small letter are the same letter. Skip everything that is not a letter.
    static int countMissing(String line) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        int missing = countMissing(line);
        System.out.println(missing == 0 ? "YES" : String.valueOf(missing));
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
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
