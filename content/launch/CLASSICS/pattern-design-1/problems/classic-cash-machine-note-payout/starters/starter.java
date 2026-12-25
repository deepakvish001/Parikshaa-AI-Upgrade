import java.io.*;
import java.util.*;

public class Main {
    // TODO: your state here

    // The note values, from the smallest to the largest. The machine starts empty.
    static void setNotes(long[] noteValues) {
        // TODO: your code here
    }

    // Add counts[i] notes of the i-th value.
    static void deposit(long[] counts) {
        // TODO: your code here
    }

    // Return the notes given of each value, or null if the machine refuses.
    static long[] withdraw(long amount) {
        // TODO: your code here
        return null;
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
