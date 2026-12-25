import java.io.*;
import java.util.*;

public class Main {
    // TODO: your state here

    // The card enters this station at time t.
    static void checkIn(int card, String station, int t) {
        // TODO: your code here
    }

    // The card leaves at this station at time t.
    static void checkOut(int card, String station, int t) {
        // TODO: your code here
    }

    // Return the average ride time from start to end.
    static double average(String start, String end) {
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
