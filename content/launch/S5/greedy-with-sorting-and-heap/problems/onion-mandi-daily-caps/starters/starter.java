import java.io.*;
import java.util.*;

public class Main {
    // On day i one bag costs price[i], and you may buy or sell at most cap[i] bags that day.
    // You start with no bags and cannot sell bags you do not have. Bags left at the end are
    // worth nothing. Return the largest possible profit.
    static long bestProfit(long[] price, long[] cap) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
