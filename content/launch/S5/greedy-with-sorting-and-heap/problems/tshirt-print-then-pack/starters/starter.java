import java.io.*;
import java.util.*;

public class Main {
    // Order i needs printTime[i] minutes on the printer, then packTime[i] minutes on the packing table.
    // Both stations handle one order at a time, in the same order. Return the earliest minute at
    // which every order is packed.
    static long fastestFinish(long[] printTime, long[] packTime) {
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
