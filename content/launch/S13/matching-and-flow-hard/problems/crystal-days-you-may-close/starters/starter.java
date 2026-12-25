import java.io.*;
import java.util.*;

public class Main {
    // Crystal i may grow on the days l[i]..r[i]. Return M and a string of n characters '0' and '1'.
    static String[] closableDays(int n, int[] l, int[] r) {
        // TODO: your code here
        return new String[] {"0", "0"};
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
