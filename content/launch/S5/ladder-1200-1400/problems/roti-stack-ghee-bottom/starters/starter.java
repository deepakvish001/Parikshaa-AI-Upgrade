import java.io.*;
import java.util.*;

public class Main {
    static class RotiPlate {
        // TODO: your fields here

        // Put c rotis with x grams of ghee each on top of the plate.
        void push(long x, int c) {
            // TODO: your code here
        }

        // Pour v grams on each of the bottom k rotis (on every roti if there are fewer than k).
        void pour(long k, long v) {
            // TODO: your code here
        }

        // Take the top roti off and return its ghee, or -1 if the plate is empty. Ghee can pass 2^31.
        long serve() {
            // TODO: your code here
            return 0;
        }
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
