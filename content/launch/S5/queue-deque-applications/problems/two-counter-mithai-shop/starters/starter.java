import java.io.*;
import java.util.*;

public class Main {
    // qa and qb hold the finish times of the people at counters A and B, first in line at the front.
    static ArrayDeque<Long> qa = new ArrayDeque<>();
    static ArrayDeque<Long> qb = new ArrayDeque<>();

    // Remove everyone who has finished by time a, then return 0 for counter A or 1 for counter B.
    static int pickCounter(long a) {
        // TODO: your code here
        return 0;
    }

    // The customer who arrived at time a joins counter c and needs s minutes. Return the finish time.
    static long joinCounter(int c, long a, long s) {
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
