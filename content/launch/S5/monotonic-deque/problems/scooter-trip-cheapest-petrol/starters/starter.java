import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total cost to ride from km 0 to km n, with a pump at every km 0 .. n - 1
    // (price c[t] per litre), 1 litre per km, a tank of k litres, and an empty tank at the start.
    // Suggested: for every km, find the lowest price among the pumps whose petrol can still be in
    // the tank, with an int[] deque (head and tail) of pumps whose prices rise from front to back.
    static long cheapestTrip(long[] c, int k) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
